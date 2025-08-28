
import { GoogleGenAI, Modality } from "@google/genai";
import { toBase64 } from '../utils/fileUtils';

// Ensure the API key is available from environment variables
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateStyledImage = async (
  imageFile: File,
  prompt: string
): Promise<string> => {
  try {
    const base64ImageData = await toBase64(imageFile);
    const mimeType = imageFile.type;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    // The model can output both text and image parts, find the image part
    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
      return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
    } else {
      // Check for safety ratings or other reasons for no image
      const safetyReason = response.candidates?.[0]?.finishReason;
      const safetyRatings = response.candidates?.[0]?.safetyRatings;
      console.error("Safety Info:", { safetyReason, safetyRatings });
      throw new Error(`Image generation failed. The model did not return an image. Reason: ${safetyReason || 'Unknown'}`);
    }

  } catch (error) {
    console.error("Error generating styled image:", error);
    // Re-throw a more user-friendly error
    if (error instanceof Error) {
        throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unknown error occurred during image generation.");
  }
};
