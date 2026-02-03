import { api } from './client';
import type {
  ChatRequest,
  ChatResponse,
  ChatTokens,
  IngredientRecognitionRequest,
  IngredientRecognitionResponse,
} from './types';

export async function sendChatMessage(
  sessionId: string,
  request: ChatRequest
): Promise<ChatResponse> {
  return api.post<ChatResponse>(`/ai/chat/${sessionId}`, request);
}

export async function getChatTokens(): Promise<ChatTokens> {
  return api.get<ChatTokens>('/ai/me/chatTokens/amount');
}

export async function recognizeIngredients(
  request: IngredientRecognitionRequest
): Promise<IngredientRecognitionResponse> {
  return api.post<IngredientRecognitionResponse>('/ai/me/ingredients', request);
}
