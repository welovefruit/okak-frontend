// Auth
export interface LoginRequest {
  provider: 'google' | 'kakao';
  providerToken: string;
}

export interface LoginResponse {
  accessToken: string;
}

// User
export interface UserProfile {
  id: number;
  nickname: string;
  email: string;
  profileUrl: string;
  tokenAmount: number;
}

// Ingredient
export type IngredientType = 'ALCOHOL' | 'GLASS' | 'LIQUEUR' | 'MIXER' | 'GARNISH';

export interface Ingredient {
  id: number;
  name: string;
  type: IngredientType;
  imageUrl: string;
  abv: number;
}

export interface AddIngredientRequest {
  ingredientsId: number;
}

// Recipe
export type RecipeSubType = 'GIN' | 'RUM' | 'WHISKEY' | 'MOCKTAIL' | 'TECHNIQUE';

export interface RecipeIngredient {
  id: number;
  name: string;
  comment: string;
  imageUrl: string;
  type: IngredientType;
  subType: RecipeSubType;
}

export interface RecipeListItem {
  id: number;
  name: string;
  abv: number;
  ingredient: RecipeIngredient;
}

export interface RecipeDetail {
  id: number;
  name: string;
  comment: string;
  imageUrl: string;
  abv: number;
  ingredient: {
    type: IngredientType;
    amount: string;
  };
  equipment: {
    glass: string;
  };
  recipe: {
    main: string;
  };
}

export interface RecipeListParams {
  abvMin?: number;
  abvMax?: number;
  ingredientIds?: string;
  sort?: 'abv' | 'name' | 'popular';
}

// Post
export type PostType = 'GIN' | 'RUM' | 'WHISKEY' | 'MOCKTAIL' | 'TECHNIQUE' | 'DISCUSSION';

export interface PostAuthor {
  id: number;
  profileUrl: string;
  nickname?: string;
}

export interface PostListItem {
  user: PostAuthor;
  type: PostType;
  title: string;
  content: string;
  imageUrls: string[];
  createdAt: string;
  like: number;
  comment: number;
}

export interface PostComment {
  user: {
    id: number;
    profileUrl: string;
    nickname: string;
  };
  createdAt: string;
  content: string;
}

export interface PostDetail {
  userId: string;
  type: PostType;
  title: string;
  contentMid: string;
  contentSub: string;
  imageUrls: string[];
  tagIds: number[];
  createdAt: string;
  like: number;
  comment: PostComment;
}

export interface CreatePostRequest {
  type: PostType;
  title: string;
  content: string;
  imageUrls: string[];
  createdAt: string;
}

export interface CreateCommentRequest {
  content: string;
}

export interface PostListParams {
  sort?: 'latest' | 'like';
  tag?: number;
}

// AI Chat
export interface ChatRequest {
  message: string;
  imageUrl?: string;
  useOwnedIngredients?: boolean;
}

export interface ChatResponse {
  reply: string;
  recipeIds: number[];
}

export interface ChatTokens {
  totalTokens: number;
  usedTokens: number;
  remainingTokens: number;
}

export interface IngredientRecognitionRequest {
  message: string;
  imageUrl: string;
}

export interface RecognizedIngredient {
  name: string;
  confidence: number;
}

export interface IngredientRecognitionResponse {
  ingredients: RecognizedIngredient[];
}
