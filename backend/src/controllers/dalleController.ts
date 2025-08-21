import { Request, Response } from "express";
import { generateDalleImage } from "../services/dalleService";
import { ImageFilter } from "../types/filters";

export async function createDalleImage(req: Request, res: Response) {
  try {
    const { prompt, filter } = req.body as { prompt: string; filter: ImageFilter };

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const imageUrl = await generateDalleImage(prompt, filter || {});
    res.json({ image: imageUrl });
  } catch (error: any) {
    console.error("Image generation failed:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
}
