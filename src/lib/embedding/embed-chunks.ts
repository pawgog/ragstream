import { embedMany } from "ai"
import { getEmbeddingModel } from "./get-embedding-model"

export async function embedChunks(texts: string[]) {
  if (texts.length === 0) return []

  const model = getEmbeddingModel()
  const result = await embedMany({
    model,
    values: texts,
    maxParallelCalls: 100,
  })

  return result.embeddings
}
