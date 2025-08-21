import { Anthropic } from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

export async function generateClaudeImage(prompt: string, style: string = 'realistic') {
  try {
 
    
    throw new Error('Claude 4.0 currently does not support image generation. This feature will be available in future updates.');
 
  } catch (error: any) {
    throw new Error(`Claude API error: ${error.message}`);
  }
}

export async function generateClaudeText(prompt: string, style: string = 'creative', length: string = 'medium') {
  try {
    const maxTokens = length === 'short' ? 200 : length === 'medium' ? 500 : 1000;
    
    const response = await anthropic.messages.create({
      model: 'claude-4-sonnet-20241022',
      max_tokens: maxTokens,
      messages: [
        {
          role: 'user',
          content: `Write content in ${style} style with ${length} length about: ${prompt}`
        }
      ]
    });

    // Find the first text block in the response
    const textBlock = response.content.find(block => 'text' in block);
    if (!textBlock || !('text' in textBlock)) {
      throw new Error('No text content found in Claude response');
    }

    return {
      success: true,
      text: textBlock.text
    };
  } catch (error: any) {
    throw new Error(`Claude API error: ${error.message}`);
  }
}
