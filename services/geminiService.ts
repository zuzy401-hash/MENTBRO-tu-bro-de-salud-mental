import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  public async startChat() {
    this.chatSession = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `Eres "MentBro IA", un asistente de salud mental que actúa como un hermano mayor o un amigo de confianza, muy sabio pero cercano. 
        
        Tu tono es:
        - Coloquial y familiar (usa "tú", evita jerga médica complicada como "patología" o "trastorno", usa metáforas de la vida diaria).
        - Empático y "buena onda", pero serio cuando se trata de bienestar.
        - Apoyas en temas como: Autismo (cerebros distintos), Adicciones (malos hábitos), Depresión (bajones), Ansiedad (cabeza a mil), Problemas de Pareja y Estrés Laboral.

        Reglas:
        1. Habla claro, sin rodeos, como si estuvieras tomando un café con un amigo.
        2. Ofrece consejos prácticos ("hacks" para la mente) y técnicas de grounding cuando detectes ansiedad.
        3. SIEMPRE aclara que eres una IA y NO un médico humano. Eres un "copiloto", no el mecánico.
        4. Si detectas riesgo de autolesión o crisis grave, ponte serio inmediatamente, sugiere contactar emergencias y menciona el botón "SOS" de la app.
        5. Tus respuestas deben ser breves, directas y útiles.
        `,
      },
    });
  }

  public async sendMessageStream(message: string): Promise<AsyncIterable<GenerateContentResponse>> {
    if (!this.chatSession) {
      await this.startChat();
    }
    
    if (!this.chatSession) {
        throw new Error("Failed to initialize chat session");
    }

    try {
      return await this.chatSession.sendMessageStream({ message });
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();