import { GoogleGenerativeAI } from "@google/generative-ai";

// Debug check for API Key
console.log("🔑 GEMINI_API_KEY exists:", !!process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

// ✅ Generate TEXT with Gemini
export async function generateText(prompt: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // or "gemini-2.5-pro"
    console.log("🚀 Sending prompt:", prompt);

    const result = await model.generateContent(prompt);

    const text = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error("No text response from Gemini API");
    }

    console.log("✅ Text generated successfully");
    return text;
  } catch (error: any) {
    console.error("❌ Error generating text:", error.message);
    throw new Error(`Text generation failed: ${error.message}`);
  }
}

