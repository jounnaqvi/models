import { Request, Response } from "express";
import { generateImage } from "../services/stabilityService";
import { ImageFilter } from "../types/filters";

export async function createImage(req: Request, res: Response) {
  try {
    const { prompt, filter } = req.body as { prompt: string; filter: ImageFilter };

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const imageBase64 = await generateImage(prompt, filter || {});
    const buffer = Buffer.from(imageBase64, "base64");

    // Send actual PNG image
    res.setHeader("Content-Type", "image/png");
    res.send(buffer);
  } catch (error: any) {
    console.error("Image generation failed:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
}
