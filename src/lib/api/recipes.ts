import { api } from './client';
import type { RecipeListItem, RecipeDetail, RecipeListParams } from './types';

export async function getRecipes(params?: RecipeListParams): Promise<RecipeListItem[]> {
  return api.get<RecipeListItem[]>('/recipes', { params: params ? { ...params } : undefined });
}

export async function getRecipe(id: number): Promise<RecipeDetail> {
  return api.get<RecipeDetail>(`/recipes/${id}`);
}
