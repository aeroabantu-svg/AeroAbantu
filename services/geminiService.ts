import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const getSafetyAdvice = async (query: string): Promise<string> => {
  if (!ai) return "AI Service Unavailable: Missing API Key.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "You are AeroAbantu, an emergency safety assistant. Provide concise, life-saving advice in bullet points. Be calm, direct, and authoritative.",
        temperature: 0.3,
      }
    });
    return response.text || "No advice available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to contact safety assistant. Please dial emergency services directly.";
  }
};