import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sendChatMessage, getChatTokens, recognizeIngredients } from '../chat';
import type { ChatRequest, IngredientRecognitionRequest } from '../types';

export const chatKeys = {
  all: ['chat'] as const,
  tokens: () => [...chatKeys.all, 'tokens'] as const,
};

export function useChatTokens() {
  return useQuery({
    queryKey: chatKeys.tokens(),
    queryFn: getChatTokens,
  });
}

export function useSendChatMessage(sessionId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: ChatRequest) => sendChatMessage(sessionId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: chatKeys.tokens() });
    },
  });
}

export function useRecognizeIngredients() {
  return useMutation({
    mutationFn: (request: IngredientRecognitionRequest) => recognizeIngredients(request),
  });
}
