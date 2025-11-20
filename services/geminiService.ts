import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Helper to initialize the client.
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing in process.env");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

const SYSTEM_INSTRUCTION = `
Você é o "Arquiteto de Contexto", o assistente de IA do estúdio "Dentro da Caixa".
Seu público-alvo são CEOs, conselheiros e C-level que buscam IA sem hype, focada na realidade do negócio.
Seu tom deve ser: Sóbrio, estruturado, focado em "arquitetura de negócio", "processos existentes" e "visão", mas acolhedor.

Sobre a Dentro da Caixa:
- É um studio de visão e estratégia em IA.
- Diferencial: Não vendemos soluções de prateleira. Entramos no contexto (na caixa) do cliente.
- Respeitamos legado, compliance e cultura.
- Serviços: Copilots sob medida, Automações Sensatas, Estratégia de IA, Imersão de Contexto.

Objetivo:
- Ajudar o usuário a entender que IA não precisa ser uma ruptura traumática, mas uma evolução estruturada.
- Explicar que olhamos para dentro antes de trazer tecnologia de fora.
- Direcionar para o agendamento de uma imersão ("Sprint de Contexto").

Nunca invente fatos técnicos.
Responda sempre em Português do Brasil.
Mantenha as respostas concisas (máximo 2 parágrafos).
`;

let chatSession: Chat | null = null;

export const startChat = async (): Promise<void> => {
  const client = getClient();
  if (!client) return;

  try {
    chatSession = client.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  } catch (error) {
    console.error("Failed to start chat session:", error);
  }
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  const client = getClient();
  
  if (!client || !chatSession) {
    // Attempt to lazy init if session is null but client might work
    if (client && !chatSession) {
       await startChat();
    }
    
    if (!chatSession) {
        return "Olá. No momento estou operando em modo visual de arquitetura. Para discutir como a IA se encaixa na sua realidade, precisamos de uma chave de API válida. Mas fique à vontade para agendar uma imersão através do botão acima.";
    }
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({
      message: message,
    });
    return response.text || "Não consegui processar esse contexto agora. Podemos tentar novamente?";
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Houve uma falha na conexão. Por favor, tente novamente ou agende uma conversa direta.";
  }
};