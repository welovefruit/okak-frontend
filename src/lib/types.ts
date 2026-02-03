// 타입 정의
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  tokens: number;
  createdAt: Date;
}

export interface Ingredient {
  id: string;
  name: string;
  nameEn: string;
  category: 'spirit' | 'mixer' | 'garnish' | 'liqueur' | 'sweetener';
  image: string;
  selected?: boolean;
}

export interface Recipe {
  id: string;
  name: string;
  nameEn: string;
  image: string;
  description: string;
  abv: 'high' | 'medium' | 'low';
  taste: {
    sweet: number;
    sour: number;
    bitter: number;
  };
  tags: string[];
  glassware: string;
  tools: string[];
  ingredients: {
    ingredientId: string;
    amount: string;
    alternatives?: string[];
  }[];
  instructions: string[];
  likes: number;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  images: string[];
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  tags: string[];
  likes: number;
  comments: number;
  createdAt: Date;
  category: 'whiskey' | 'gin' | 'rum' | 'mocktail' | 'technique' | 'discussion';
}

export interface Comment {
  id: string;
  postId: string;
  content: string;
  author: {
    id: string;
    name: string;
    avatar?: string;
  };
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  recipe?: Recipe;
  timestamp: Date;
}

export type PageType = 
  | 'home' 
  | 'login' 
  | 'signup'
  | 'ingredients' 
  | 'ingredients-ai'
  | 'chat' 
  | 'recipes'
  | 'recipe' 
  | 'community' 
  | 'post-detail'
  | 'post-create'
  | 'mypage'
  | 'settings';