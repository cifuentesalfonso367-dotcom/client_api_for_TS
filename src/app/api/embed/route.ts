import { NextResponse } from 'next/server';
import { generateEmbedding } from '@/servicio/iaService';
import { MOCK_TEXTS } from '@/data/mockDatabase';
import { cosineSimilarity } from '@/lib/utils';
import { getCachedEmbedding, setCachedEmbedding } from '@/lib/embeddingCache';

async function getEmbedding(text: string): Promise<number[]> {
    const cached = getCachedEmbedding(text);
    if (cached) return cached;

    const vector = await generateEmbedding(text);
    setCachedEmbedding(text, vector);
    return vector;
}

export async function POST(req: Request) {
    try {
        const { query } = await req.json();

        if (!query) return NextResponse.json({ error: "Query is required" }, { status: 400 });

        const queryVector = await getEmbedding(query);

        const mockWithVectors = await Promise.all(
            MOCK_TEXTS.map(async (text) => ({
                text,
                vector: await getEmbedding(text),
            }))
        );

        const results = mockWithVectors
            .map((item) => ({
                text: item.text,
                similarity: (cosineSimilarity(queryVector, item.vector) * 100).toFixed(2) + "%",
            }))
            .sort((a, b) => parseFloat(b.similarity) - parseFloat(a.similarity));

        return NextResponse.json({ query, results });

    } catch (error) {
        console.error("Embedding Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}