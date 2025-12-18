
import { GoogleGenAI, Type } from "@google/genai";
import { Client } from "../types";

export const getGeminiInsights = async (client: Client): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analise o seguinte cliente para um sistema de CRM e sugira uma estratégia de abordagem personalizada:
    Nome: ${client.name}
    Empresa: ${client.company}
    Status: ${client.status}
    Notas: ${client.notes}
    
    Por favor, forneça:
    1. Uma breve análise do perfil.
    2. Três ações recomendadas para fortalecer o relacionamento.
    3. Um exemplo de mensagem de acompanhamento (follow-up).
    Responda em Português com formatação Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text || "Não foi possível gerar insights no momento.";
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Erro ao conectar com a IA para gerar insights.";
  }
};

export const generateMockClient = async (): Promise<Partial<Client>> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Gere dados fictícios para um novo cliente corporativo brasileiro.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            company: { type: Type.STRING },
            notes: { type: Type.STRING },
          },
          required: ["name", "email", "phone", "company", "notes"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Erro ao gerar mock:", error);
    return {};
  }
};
