
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const explainConcept = async (concept: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explica el concepto "${concept}" utilizando la Técnica Feynman. 
      Sigue estos pasos:
      1. Explicación extremadamente simple (como para un niño de 8 años).
      2. Usa una analogía creativa.
      3. Identifica un punto común donde las personas suelen confundirse.
      Mantén un tono alentador y educativo en Español.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error al llamar a Gemini:", error);
    throw error;
  }
};

export const checkUnderstanding = async (concept: string, explanation: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `El usuario está intentando explicar el concepto "${concept}" usando la técnica Feynman.
      La explicación del usuario fue: "${explanation}"
      
      Evalúa si la explicación es correcta y simple. 
      Si hay lagunas en el conocimiento, señálalas educadamente.
      Da una nota de 0 a 10 para la claridad.
      Responde en Español de forma concisa.`,
      config: {
        temperature: 0.5,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error al evaluar la explicación:", error);
    throw error;
  }
};
