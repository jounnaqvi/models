import fetch from "node-fetch";
import FormData from "form-data"; // <-- ensure you import this
import { ImageFilter } from "../types/filters";

const STABILITY_API_URL =
  process.env.STABILITY_API_URL ||
  "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image";

export async function generateImage(prompt: string, filter: ImageFilter) {
  const apiKey = process.env.STABILITY_API_KEY;
  if (!apiKey) throw new Error("Missing STABILITY_API_KEY in .env");

  // build final prompt with filters
  let finalPrompt = prompt;
  if (filter?.style) finalPrompt += `, ${filter.style} style`;
  if (filter?.color) finalPrompt += `, ${filter.color}`;

  const size = filter?.size || "512x512";
  const [width, height] = size.split("x").map(Number);

  const formData = new FormData();
  formData.append("prompt", finalPrompt);
  formData.append("cfg_scale", "7");
  formData.append("height", String(height || 512));
  formData.append("width", String(width || 512));
  formData.append("samples", "1");
  formData.append("steps", "30");

  console.log("📝 Final prompt:", finalPrompt);

  const response = await fetch(STABILITY_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
      // ⚠️ DON'T manually set Content-Type here, form-data sets boundary automatically
    },
    body: formData,
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`Stability AI error: ${err}`);
  }

  const result = (await response.json()) as any;

  console.log("🔍 Stability API response keys:", Object.keys(result));

  // ✅ Try multiple formats (depends on endpoint/model)
  if (result?.image) {
    return result.image; // The API returns the image directly in 'image' field
  }
  if (result?.artifacts?.[0]?.base64) {
    return result.artifacts[0].base64;
  }
  if (result?.image_base64) {
    return result.image_base64;
  }

  throw new Error("Image base64 not found in Stability response");
}