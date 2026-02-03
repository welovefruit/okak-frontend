import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getIngredients, getMyIngredients, addMyIngredient, GetIngredientsParams } from '../ingredients';
import type { AddIngredientRequest } from '../types';

export const ingredientKeys = {
  all: ['ingredients'] as const,
  lists: () => [...ingredientKeys.all, 'list'] as const,
  list: (params?: GetIngredientsParams) => [...ingredientKeys.lists(), params] as const,
  my: () => [...ingredientKeys.all, 'my'] as const,
};

export function useIngredients(params?: GetIngredientsParams) {
  return useQuery({
    queryKey: ingredientKeys.list(params),
    queryFn: () => getIngredients(params),
  });
}

export function useMyIngredients() {
  return useQuery({
    queryKey: ingredientKeys.my(),
    queryFn: getMyIngredients,
  });
}

export function useAddMyIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: AddIngredientRequest) => addMyIngredient(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ingredientKeys.my() });
    },
  });
}
