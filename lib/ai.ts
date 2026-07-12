import { GoogleGenAI } from '@google/genai';

let aiClient: GoogleGenAI | null = null;

export function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      throw new Error('GEMINI_API_KEY environment variable is not set yet.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

const MODELS = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-1.5-flash"];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function generateContentWithFallback(
  prompt: string,
  config: any,
  retries = 2
) {
  let lastError: any = null;

  for (const model of MODELS) {
    let attempt = 0;
    while (attempt <= retries) {
      try {
        const ai = getAI();
        console.log(`[Gemini Fallback System] Attempting generateContent with: ${model} (Attempt ${attempt + 1}/${retries + 1})`);
        const response = await ai.models.generateContent({
          model: model,
          contents: prompt,
          config: config
        });
        return response;
      } catch (error: any) {
        lastError = error;
        console.warn(`[Gemini Fallback System] Warning on ${model} (Attempt ${attempt + 1}):`, error.message || error);
        
        const isTransient = error.status === 503 || error.status === 429 || error.message?.includes("503") || error.message?.includes("429");
        if (isTransient && attempt < retries) {
          attempt++;
          const waitTime = Math.pow(2, attempt) * 500;
          await sleep(waitTime);
          continue;
        }
        break;
      }
    }
  }
  
  throw lastError || new Error("All fallback models failed for generateContent.");
}

export async function sendMessageWithFallback(
  geminiHistory: any[],
  systemInstruction: string,
  message: string,
  retries = 2
) {
  let lastError: any = null;

  for (const model of MODELS) {
    let attempt = 0;
    while (attempt <= retries) {
      try {
        const ai = getAI();
        console.log(`[Gemini Fallback System] Attempting chat message with: ${model} (Attempt ${attempt + 1}/${retries + 1})`);
        const chat = ai.chats.create({
          model: model,
          history: geminiHistory,
          config: {
            systemInstruction
          }
        });
        
        const response = await chat.sendMessage({
          message: message
        });
        return response;
      } catch (error: any) {
        lastError = error;
        console.warn(`[Gemini Fallback System] Warning on ${model} (Attempt ${attempt + 1}):`, error.message || error);
        
        const isTransient = error.status === 503 || error.status === 429 || error.message?.includes("503") || error.message?.includes("429");
        if (isTransient && attempt < retries) {
          attempt++;
          const waitTime = Math.pow(2, attempt) * 500;
          await sleep(waitTime);
          continue;
        }
        break;
      }
    }
  }
  
  throw lastError || new Error("All fallback models failed for chat.");
}
