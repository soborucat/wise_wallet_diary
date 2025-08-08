import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { GEMINI_MODEL_TEXT } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API_KEY가 설정되지 않았습니다. 금융 자문가 기능이 비활성화됩니다.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const getFinancialTip = async (query: string): Promise<string> => {
  if (!ai) {
    return "금융 자문가를 현재 사용할 수 없습니다 (API 키가 구성되지 않음).";
  }

  try {
    const systemInstruction = "당신은 도움이 되는 금융 도우미입니다. 간결하고 실용적이며 일반적인 금융 조언을 제공해주세요. 답변은 100단어 미만으로 해주세요. 투자 추천이나 특정 금융 상품 조언은 제공하지 마세요.";
    
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_TEXT,
      contents: `${query}에 대한 간결한 금융 팁을 제공해주세요.`,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
      }
    });

    return response.text;
  } catch (error) {
    console.error('Gemini에서 금융 팁을 가져오는 중 오류 발생:', error);
    if (error instanceof Error) {
        return `금융 팁을 가져오는 중 오류 발생: ${error.message}. 나중에 다시 시도해주세요.`;
    }
    return '금융 팁을 가져오는 중 예상치 못한 오류가 발생했습니다.';
  }
};