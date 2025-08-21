import { Request, Response } from "express";
import { generateDeepAIImage } from "../services/deepaiService";

export async function createDeepAIImage(req: Request, res: Response) {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const imageUrl = await generateDeepAIImage(prompt);

    res.json({ success: true, imageUrl });
  } catch (error: any) {
    console.error("DeepAI generation failed:", error);
    res.status(500).json({ error: error.message || "Something went wrong" });
  }
}
