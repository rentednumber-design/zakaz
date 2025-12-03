import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { PDFParse } from 'pdf-parse';
import mammoth from 'mammoth';

// Initialize Supabase Admin Client
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const embeddingModel = genAI.getGenerativeModel({ model: "text-embedding-004" });

const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 200;

function chunkText(text: string, size: number, overlap: number): string[] {
    const chunks: string[] = [];
    let start = 0;
    while (start < text.length) {
        const end = start + size;
        chunks.push(text.slice(start, end));
        start += size - overlap;
    }
    return chunks;
}

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        let text = '';

        if (file.type === 'application/pdf') {
            const parser = new PDFParse({ data: buffer });
            const result = await parser.getText();
            await parser.destroy();
            text = result.text;
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const result = await mammoth.extractRawText({ buffer });
            text = result.value;
        } else if (file.type === 'text/plain') {
            text = buffer.toString('utf-8');
        } else {
            return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
        }

        // Clean extracted text
        text = text.replace(/\s+/g, ' ').trim();

        if (!text) {
            return NextResponse.json({ error: 'No text extracted' }, { status: 400 });
        }

        // Chunk the text
        const chunks = chunkText(text, CHUNK_SIZE, CHUNK_OVERLAP);

        // Generate embeddings and store in Supabase
        const storedChunks = [];
        for (const chunk of chunks) {
            const result = await embeddingModel.embedContent(chunk);
            const embedding = result.embedding.values;

            const { data, error } = await supabase
                .from('documents')
                .insert({
                    content: chunk,
                    metadata: { filename: file.name, type: file.type },
                    embedding
                })
                .select()
                .single();

            if (error) {
                console.error('Error inserting chunk:', error);
            } else {
                storedChunks.push(data);
            }
        }

        return NextResponse.json({ success: true, chunksProcessed: storedChunks.length });

    } catch (error) {
        console.error('Upload processing error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
