
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you would have a more robust way of handling this.
  // For this project, we assume the API_KEY is set in the environment.
  console.error("Gemini API key not found in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const extractVinFromImage = async (base64Image: string, mimeType: string): Promise<string> => {
  try {
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType,
      },
    };

    const textPart = {
      text: "Read the Vehicle Identification Number (VIN) from this image. The VIN is a 17-character alphanumeric code. Respond with ONLY the 17-character VIN, with no extra text, explanations, or labels."
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });
    
    const vin = response.text.trim().replace(/[^A-Z0-9]/g, '');

    if (vin.length !== 17) {
        throw new Error(`Extracted text is not a valid 17-character VIN. Got: ${vin}`);
    }

    return vin.toUpperCase();

  } catch (error) {
    console.error('Error extracting VIN from image:', error);
    throw new Error('Failed to analyze the VIN image. Please try again with a clearer picture.');
  }
};
