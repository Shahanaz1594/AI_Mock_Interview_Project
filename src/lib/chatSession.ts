import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GOOGLE_API_KEY
);

export const generateAIResponse = async (prompt: string): Promise<string> => {
  const model = genAI.getGenerativeModel({
    model: "gemini-3-flash-preview",
  });

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  if (!text) {
    throw new Error("Empty response from AI");
  }

  return text;
};