import { Request, Response } from 'express';
import { generateClaudeImage, generateClaudeText } from '../services/claudeService';

export async function createClaudeImage(req: Request, res: Response) {
  try {
    const { prompt, style = 'realistic' } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    const result = await generateClaudeImage(prompt, style);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}

export async function createClaudeText(req: Request, res: Response) {
  try {
    const { prompt, style = 'creative', length = 'medium' } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        error: 'Prompt is required'
      });
    }

    const result = await generateClaudeText(prompt, style, length);
    res.json({
      success: true,
      text: {
        id: Date.now().toString(),
        text: result.text,
        prompt: prompt,
        model: 'claude-4.0',
        timestamp: new Date(),
        style: style,
        length: length
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
