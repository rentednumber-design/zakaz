import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import mammoth from 'mammoth';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const embeddingModel = genAI.getGenerativeModel({ model: 'text-embedding-004' });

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

async function processWord(buffer: Buffer) {
    const result = await mammoth.extractRawText({ buffer });
    const cleaned = result.value.replace(/\s+/g, ' ').trim();
    return chunkText(cleaned, CHUNK_SIZE, CHUNK_OVERLAP);
}

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // Only allow Word documents
        if (
            file.type !==
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ) {
            return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const chunks = await processWord(buffer);

        if (!chunks.length) {
            return NextResponse.json({ error: 'No text extracted' }, { status: 400 });
        }

        const storedChunks = [];

        for (const chunk of chunks) {
            try {
                const embeddingResult = await embeddingModel.embedContent(chunk);
                const embedding = embeddingResult.embedding.values;

                const { data, error } = await supabase
                    .from('documents')
                    .insert({
                        content: chunk,
                        metadata: { filename: file.name, type: file.type },
                        embedding,
                    })
                    .select()
                    .single();

                if (error) console.error('Error inserting chunk:', error);
                else storedChunks.push(data);
            } catch (err) {
                console.error('Error generating embedding:', err);
            }
        }

        return NextResponse.json({ success: true, chunksProcessed: storedChunks.length });
    } catch (err) {
        console.error('Upload processing error:', err);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
