import { GoogleGenAI } from "@google/genai";
import { TOOLS } from "../constants";
import { ToolId } from "../types";

export const generateAIResponse = async (
  toolId: ToolId,
  modeId: string,
  input: string,
  options: Record<string, string>
): Promise<string> => {
  try {
    const tool = TOOLS.find((t) => t.id === toolId);
    if (!tool) throw new Error("Tool not found");

    const mode = tool.modes.find((m) => m.id === modeId);
    if (!mode) throw new Error("Mode not found");

    // Construct a specific prompt
    let prompt = `Task: ${mode.label}\n\n`;
    
    // Add specific options if they exist
    Object.entries(options).forEach(([key, value]) => {
      if (value) {
        prompt += `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}\n`;
      }
    });

    prompt += `\nUser Input:\n${input}\n\n`;
    prompt += `Provide a high-quality, structured response based on the system context.`;

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Using gemini-2.5-flash for speed and efficiency for text tools
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: tool.systemPromptPrefix,
        temperature: 0.7,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return text;

  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Error generating response. Please check your API key and try again.";
  }
};