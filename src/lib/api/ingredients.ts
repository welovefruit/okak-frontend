import { api } from './client';
import type { Ingredient, IngredientType, AddIngredientRequest } from './types';

export interface GetIngredientsParams {
  type?: IngredientType;
}

export async function getIngredients(params?: GetIngredientsParams): Promise<Ingredient[]> {
  return api.get<Ingredient[]>('/ingredients', { params: params ? { ...params } : undefined });
}

export async function getMyIngredients(): Promise<Ingredient[]> {
  return api.get<Ingredient[]>('/users/me/ingredients');
}

export async function addMyIngredient(request: AddIngredientRequest): Promise<void> {
  return api.post<void>('/users/me/ingredients', request);
}
