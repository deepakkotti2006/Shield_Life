
import { GoogleGenAI } from "@google/genai";
import { UserDetails, AddictionType } from "../types";

export const getRecoveryAdvice = async (user: UserDetails, addiction: AddictionType): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User is ${user.age} years old and is dealing with ${addiction} addiction. 
      Provide a highly encouraging, short (max 100 words), and professional message of support. 
      Include one specific evidence-based tip for someone of their age dealing with this specific addiction. 
      Use a compassionate and non-judgmental tone.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "You are stronger than you think. Keep moving forward one day at a time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Recovery is a journey, not a destination. Stay consistent and seek professional help whenever needed.";
  }
};
