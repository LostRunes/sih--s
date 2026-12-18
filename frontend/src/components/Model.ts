import { GoogleGenAI } from "@google/genai";

// Initialize GoogleGenAI with the API key from the environment variable
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateContent = async (prompt: string): Promise<string> => {
  // Check if API key is configured
  if (!apiKey || !ai) {
    console.warn("Google Gemini API key not configured. Chatbot functionality will be limited.");
    return "Chatbot is not configured. Please add your Google Gemini API key to use this feature.";
  }

  try {
    // Call the Gemini API to generate content
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash", // Specify the model
      contents: prompt, // Pass the user prompt
    });

    // Return the generated text
    return response.text ?? "Sorry, no response generated.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Sorry, I'm having trouble responding right now.";
  }
};