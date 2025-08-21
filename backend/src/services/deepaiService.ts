import fetch from "node-fetch";

const DEEPAI_API_URL = "https://api.deepai.org/api/text2img";

// 🔑 Get your free API key from https://deepai.org/
const apiKey = process.env.DEEPAI_API_KEY || "bc0b537a-9cb9-4e84-96a2-a677041a37ab";

export async function generateDeepAIImage(prompt: string): Promise<string> {
  const response = await fetch(DEEPAI_API_URL, {
    method: "POST",
    headers: {
      "Api-Key": apiKey,
    },
    body: new URLSearchParams({ text: prompt }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`DeepAI error: ${err}`);
  }

  const result = (await response.json()) as any;
  return result.output_url; // ✅ DeepAI returns a direct image URL
}
