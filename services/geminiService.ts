

import { GoogleGenAI } from "@google/genai";

// Fix: Always use a named parameter and access API_KEY directly from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  async generateProductDescription(name: string, category: string): Promise<string> {
    try {
      // Fix: Use generateContent with model and prompt in a single call as required.
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a compelling, short, and professional e-commerce product description for a product named "${name}" in the "${category}" category. Keep it under 50 words.`
      });
      // Fix: Correctly access the .text property on the response object.
      return response.text || "Failed to generate description.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "An error occurred while generating the description.";
    }
  },

  async generateMarketingSlogan(content: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Create a punchy marketing slogan for a website based on this current theme: "${content}". Max 10 words.`
      });
      return response.text || "";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "";
    }
  }
};
