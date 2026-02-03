import { useState } from 'react';
import { Camera, Check, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Ingredient, PageType } from '@/lib/types';

interface IngredientsPageProps {
  ingredients: Ingredient[];
  onToggleIngredient: (id: string) => void;
  onNavigate: (page: PageType) => void;
}

export function IngredientsPage({ ingredients, onToggleIngredient, onNavigate }: IngredientsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: '전체' },
    { value: 'spirit', label: '증류주' },
    { value: 'mixer', label: '믹서' },
    { value: 'garnish', label: '가니쉬' },
    { value: 'liqueur', label: '리큐르' },
    { value: 'sweetener', label: '감미료' },
  ];

  const filteredIngredients = ingredients.filter((ingredient) => {
    const matchesSearch = ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ingredient.nameEn.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || ingredient.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedCount = ingredients.filter((i) => i.selected).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-alt">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">나의 바</h1>
          <p className="text-gray-400">보유한 재료를 선택하면 만들 수 있는 칵테일을 추천해드립니다</p>
        </div>

        {/* Summary & Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 bg-card border border-border rounded-lg p-4">
            <div className="text-sm text-gray-400 mb-1">선택된 재료</div>
            <div className="text-2xl text-primary">{selectedCount}개</div>
          </div>
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary-hover h-auto py-4"
            onClick={() => onNavigate('ingredients-ai')}
          >
            <Camera className="mr-2 h-5 w-5" />
            AI로 재료 인식하기
          </Button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="재료 검색 (예: 보드카, 라임...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border text-white placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-6">
          <TabsList className="bg-card border border-border w-full justify-start overflow-x-auto flex-nowrap">
            {categories.map((category) => (
              <TabsTrigger
                key={category.value}
                value={category.value}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-300 whitespace-nowrap"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredIngredients.map((ingredient) => (
            <Card
              key={ingredient.id}
              className={`relative overflow-hidden cursor-pointer transition-all ${
                ingredient.selected
                  ? 'bg-primary/10 border-primary shadow-lg shadow-primary/20'
                  : 'bg-card border-border hover:border-primary/50'
              }`}
              onClick={() => onToggleIngredient(ingredient.id)}
            >
              <div className="aspect-square bg-gradient-to-br from-secondary to-card flex items-center justify-center relative">
                {ingredient.selected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div className="text-5xl">
                  {ingredient.category === 'spirit' && '🥃'}
                  {ingredient.category === 'mixer' && '🧃'}
                  {ingredient.category === 'garnish' && '🍋'}
                  {ingredient.category === 'liqueur' && '🍷'}
                  {ingredient.category === 'sweetener' && '🍯'}
                </div>
              </div>
              <div className="p-3">
                <div className="text-white mb-1">{ingredient.name}</div>
                <div className="text-xs text-gray-400">{ingredient.nameEn}</div>
                <Badge 
                  variant="secondary" 
                  className="mt-2 text-xs bg-secondary text-gray-300"
                >
                  {categories.find(c => c.value === ingredient.category)?.label}
                </Badge>
              </div>
            </Card>
          ))}
        </div>

        {filteredIngredients.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-gray-400">검색 결과가 없습니다</p>
          </div>
        )}

        {/* Bottom Action */}
        <div className="mt-8 text-center">
          <Button 
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary-hover"
            onClick={() => onNavigate('chat')}
          >
            선택한 재료로 칵테일 추천받기
          </Button>
        </div>
      </div>
    </div>
  );
}
