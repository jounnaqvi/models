import { Request, Response } from "express";
import { generateText } from "../services/geminiService";

export async function createText(req: Request, res: Response) {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const generatedText = await generateText(prompt);
    
    // Return the expected format
    res.json({
      success: true,
      text: {
        id: Date.now().toString(), // Generate a unique ID
        text: generatedText,
        prompt: prompt,
        model: 'gemini',
        timestamp: new Date(),
        style: req.body.style || 'creative',
        length: req.body.length || 'medium'
      }
    });
  } catch (error: any) {
    console.error("Text generation failed:", error);
    res.status(500).json({ 
      success: false,
      error: error.message || "Something went wrong" 
    });
  }
}
