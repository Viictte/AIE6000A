import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to parse base64 data URI
const parseBase64 = (base64Data: string) => {
  const match = base64Data.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
  if (match) {
    return { mimeType: match[1], data: match[2] };
  }
  return { mimeType: 'image/jpeg', data: base64Data };
};

interface ScriptPanel {
  caption: string;
  visualDescription: string;
}

interface ScriptResponse {
  title: string;
  characterDescription: string;
  panels: ScriptPanel[];
}

/**
 * Generates a comic book script based on the mode and inputs.
 */
export const generateStoryScript = async (
  mode: 'HERO' | 'LESSON',
  childName: string,
  context: string,
  panelCount: number
): Promise<ScriptResponse> => {
  
  // Revised prompt to be more direct about the story content
  const prompt = `Create a ${panelCount}-panel comic book script for a 4-year-old child named ${childName}. 
    
    STORY PREMISE: ${context}
    
    It MUST have exactly ${panelCount} panels.

    Instructions:
    1. The story must follow the STORY PREMISE closely.
    2. Define a consistent "characterDescription" (clothes, hair style, accessories) that matches the STORY PREMISE theme (e.g. if space, wear spacesuit; if Greek myth, wear tunic/armor).
    3. The captions should be short and easy for a child to understand.

    For each panel, provide:
    1. A short, punchy caption or dialogue (max 15 words).
    2. A visual description for the artist.`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            characterDescription: { type: Type.STRING, description: "A detailed description of the child's outfit and appearance to be used in every panel for consistency. Must match the story theme." },
            panels: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  caption: { type: Type.STRING },
                  visualDescription: { type: Type.STRING },
                },
                required: ["caption", "visualDescription"],
              },
            },
          },
          required: ["title", "characterDescription", "panels"],
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No text generated");
    
    return JSON.parse(jsonText) as ScriptResponse;
  } catch (error) {
    console.error("Error generating story script:", error);
    throw new Error("Failed to write the comic script.");
  }
};

/**
 * Generates a single panel image using the child's photo and a specific scene prompt.
 */
export const generatePanelImage = async (
  base64Image: string,
  scenePrompt: string
): Promise<string> => {
  try {
    const { mimeType, data } = parseBase64(base64Image);

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: data
            }
          },
          {
            text: `Create a comic book panel illustration. 
            Instruction: ${scenePrompt}.
            
            Style: Bright, colorful, clean lines, comic book style, flat shading. 
            
            CRITICAL: 
            1. Keep the facial features of the child in the reference image provided.
            2. Maintain the character's clothing and appearance exactly as described in the instruction.
            3. Do NOT include speech bubbles or text in the image itself.`
          }
        ]
      }
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
           const outMimeType = part.inlineData.mimeType || 'image/png';
           return `data:${outMimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Error generating panel image:", error);
    // Return a placeholder or re-throw? Re-throwing lets the UI handle partial failures if needed.
    throw error;
  }
};

/**
 * Edits a generated image panel based on user prompt.
 */
export const editGeneratedImage = async (
  currentImageBase64: string,
  editPrompt: string
): Promise<string> => {
    try {
    const { mimeType, data } = parseBase64(currentImageBase64);

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: