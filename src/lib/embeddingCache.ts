const cache = new Map<string, number[]>();

export function getCachedEmbedding(text: string): number[] | undefined {
    return cache.get(text);
}

export function setCachedEmbedding(text: string, vector: number[]): void {
    cache.set(text, vector);
}
