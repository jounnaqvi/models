import OpenAI from "openai";
import { ImageFilter } from "../types/filters";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!, 
});

export async function generateDalleImage(prompt: string, filter: ImageFilter) {
  const fullPrompt = `
    ${prompt}
    Style: ${filter?.style || "realistic"}
    Color tone: ${filter?.color || "natural"}
  `;

  const response = await openai.images.generate({
    model:  "gpt-image-1", 
    prompt: fullPrompt,
    size: filter?.size || "512x512",
    n: 1,
  });

  if (!response.data || response.data.length === 0) {
    throw new Error("No image generated from DALL·E API");
  }
  return response.data[0].url;
}
