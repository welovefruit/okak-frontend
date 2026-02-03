'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { mockUser, mockIngredients, mockRecipes, mockPosts } from './mock-data';
import type { User, Ingredient, Recipe, Post } from './types';

interface AppContextType {
  // Auth
  isLoggedIn: boolean;
  user: User;
  login: (name: string) => void;
  logout: () => void;

  // Ingredients
  ingredients: Ingredient[];
  toggleIngredient: (id: string) => void;
  addIngredients: (ingredientIds: string[]) => void;

  // Data
  recipes: Recipe[];
  posts: Post[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User>(mockUser);
  const [ingredients, setIngredients] = useState<Ingredient[]>(mockIngredients);
  const [recipes] = useState<Recipe[]>(mockRecipes);
  const [posts] = useState<Post[]>(mockPosts);

  const login = (name: string) => {
    setIsLoggedIn(true);
    setUser({ ...user, name });
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  const toggleIngredient = (id: string) => {
    setIngredients((prev) =>
      prev.map((ing) => (ing.id === id ? { ...ing, selected: !ing.selected } : ing))
    );
  };

  const addIngredients = (ingredientIds: string[]) => {
    setIngredients((prev) =>
      prev.map((ing) => ({
        ...ing,
        selected: ingredientIds.includes(ing.id) ? true : ing.selected,
      }))
    );
  };

  return (
    <AppContext.Provider
      value={{
        isLoggedIn,
        user,
        login,
        logout,
        ingredients,
        toggleIngredient,
        addIngredients,
        recipes,
        posts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

