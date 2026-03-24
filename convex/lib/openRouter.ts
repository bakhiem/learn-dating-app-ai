import { OpenRouter } from "@openrouter/sdk";

const openRouter = new OpenRouter({
  apiKey: process.env.OPEN_ROUTER_KEY,
});

// Default models
const EMBEDDING_MODEL = "nvidia/llama-nemotron-embed-vl-1b-v2:free";
const CHAT_MODEL = "openai/gpt-5.2";

/**
 * Generate an embedding vector for the given text
 * Uses the text-embedding-3-small model (1536 dimensions)
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  console.log("input", text);
  const result = await openRouter.embeddings.generate({
    requestBody: {
      input: text,
      model: EMBEDDING_MODEL,
    },
  });
  console.log("response", result.data);
  return result.data[0].embedding;
}

/**
 * Generate a chat completion for the given prompt
 * Uses gpt-4o-mini model by default
 */
// export async function generateChatCompletion(
//   prompt: string,
//   options?: {
//     maxTokens?: number;
//     temperature?: number;
//   },
// ): Promise<string> {
//   const response = await openai.chat.completions.create({
//     model: CHAT_MODEL,
//     messages: [{ role: "user", content: prompt }],
//     max_tokens: options?.maxTokens ?? 150,
//     temperature: options?.temperature ?? 0.7,
//   });

//   return response.choices[0].message.content ?? "";
// }
