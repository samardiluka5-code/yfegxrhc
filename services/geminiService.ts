
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Scene, StoryboardConfig } from "../types";

export const extractScenesFromScript = async (scriptText: string): Promise<Scene[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Analyze the following script and extract the most visually important scenes for a storyboard. 
    Return a JSON array of scenes. 
    Each scene must have:
    - sceneNumber: sequential number
    - description: brief narrative description
    - visualPrompt: a highly detailed, descriptive visual prompt for an image generator. Focus on lighting, camera angle, character appearance, and setting.

    Script:
    ${scriptText}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            sceneNumber: { type: Type.INTEGER },
            description: { type: Type.STRING },
            visualPrompt: { type: Type.STRING }
          },
          required: ["sceneNumber", "description", "visualPrompt"]
        }
      }
    }
  });

  const scenes = JSON.parse(response.text || "[]");
  return scenes.map((s: any, index: number) => ({
    ...s,
    id: `scene-${index}`,
    status: 'pending'
  }));
};

export const generateSceneImage = async (
  prompt: string, 
  config: StoryboardConfig
): Promise<string> => {
  // Always create a new instance to ensure we pick up the latest selected key if changed
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: config.aspectRatio,
        imageSize: config.imageSize
      }
    }
  });

  let imageUrl = "";
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      break;
    }
  }

  if (!imageUrl) throw new Error("No image was generated");
  return imageUrl;
};

export const createChatSession = (systemInstruction: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  return ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: { systemInstruction }
  });
};
