import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Supabase Admin Client
const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
const embeddingModel = genAI.getGenerativeModel({ model: "text-embedding-004" });
const chatModel = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

export async function POST(req: NextRequest) {
    try {
        const { question } = await req.json();

        if (!question) {
            return NextResponse.json({ error: 'No question provided' }, { status: 400 });
        }

        // 1. Generate embedding for the question
        const embeddingResult = await embeddingModel.embedContent(question);
        const queryEmbedding = embeddingResult.embedding.values;

        // 2. Search for relevant documents
        const { data: documents, error: searchError } = await supabase.rpc('match_documents', {
            query_embedding: queryEmbedding,
            match_threshold: 0.3, // Lowered threshold to be more inclusive
            match_count: 5
        });

        if (searchError) {
            console.error('Vector search error:', searchError);
            return NextResponse.json({ error: 'Failed to retrieve documents' }, { status: 500 });
        }

        // 3. Construct context
        const context = documents?.map((doc: any) => doc.content).join('\n\n') || '';

        // 4. Generate answer
        const prompt = `You are a helpful AI assistant for the "Arpenov Project", a scientific platform dedicated to the digitalization of water resources in Kazakhstan.
Your role is to assist users with questions related to water resource management, scientific research, and the project's data.

Use the provided context to answer the question. The context contains information from uploaded documents.
If the answer is found in the context, cite the source if possible.
If the answer is NOT found in the context, you may use your general knowledge about water resources, hydrology, and Kazakhstan's geography, but explicitly state that this information is not from the project's internal documents.

Maintain a professional, scientific, yet accessible tone.
Answer in the same language as the user's question (Kazakh, Russian, or English).

Context:
${context}

Question:
${question}`;

        const result = await chatModel.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        return NextResponse.json({ answer: text });

    } catch (error) {
        console.error('Chat processing error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
