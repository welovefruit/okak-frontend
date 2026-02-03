import { useState } from 'react';
import { Search, SlidersHorizontal, TrendingUp, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Recipe, PageType } from '@/lib/types';

interface RecipesPageProps {
  recipes: Recipe[];
  onNavigate: (page: PageType, id?: string) => void;
}

export function RecipesPage({ recipes, onNavigate }: RecipesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'latest'>('popular');
  const [filterAbv, setFilterAbv] = useState<string>('all');
  const [filterBase, setFilterBase] = useState<string>('all');

  const abvFilters = [
    { value: 'all', label: '전체' },
    { value: 'high', label: '높음' },
    { value: 'medium', label: '보통' },
    { value: 'low', label: '낮음' },
  ];

  const baseFilters = [
    { value: 'all', label: '전체 베이스' },
    { value: 'gin', label: '진' },
    { value: 'vodka', label: '보드카' },
    { value: 'rum', label: '럼' },
    { value: 'whiskey', label: '위스키' },
    { value: 'tequila', label: '데킬라' },
  ];

  const filteredRecipes = recipes
    .filter((recipe) => {
      const matchesSearch = 
        recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesAbv = filterAbv === 'all' || recipe.abv === filterAbv;
      const matchesBase = filterBase === 'all' || recipe.tags.some(tag => tag.toLowerCase().includes(filterBase));
      return matchesSearch && matchesAbv && matchesBase;
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.likes - a.likes;
      return 0; // latest는 임의 순서 (실제로는 createdAt 필요)
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-alt">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">칵테일 레시피</h1>
          <p className="text-gray-400">
            다양한 칵테일 레시피를 검색하고 만들어보세요
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="레시피 검색 (예: 모히또, Mojito...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border text-white placeholder:text-gray-500"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="border-border text-gray-300">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                {sortBy === 'popular' ? '인기순' : '최신순'}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-card border-border">
              <DropdownMenuItem
                onClick={() => setSortBy('popular')}
                className="text-gray-300 hover:text-white cursor-pointer"
              >
                <TrendingUp className="mr-2 h-4 w-4" />
                인기순
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSortBy('latest')}
                className="text-gray-300 hover:text-white cursor-pointer"
              >
                <Clock className="mr-2 h-4 w-4" />
                최신순
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Filters */}
        <div className="space-y-4 mb-6">
          {/* ABV Filter */}
          <div>
            <div className="text-sm text-gray-400 mb-2">알코올 도수</div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {abvFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={filterAbv === filter.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterAbv(filter.value)}
                  className={
                    filterAbv === filter.value
                      ? 'bg-primary text-primary-foreground hover:bg-primary-hover whitespace-nowrap'
                      : 'border-border text-gray-300 hover:text-white hover:border-primary whitespace-nowrap'
                  }
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Base Spirit Filter */}
          <div>
            <div className="text-sm text-gray-400 mb-2">베이스 술</div>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {baseFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={filterBase === filter.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilterBase(filter.value)}
                  className={
                    filterBase === filter.value
                      ? 'bg-primary text-primary-foreground hover:bg-primary-hover whitespace-nowrap'
                      : 'border-border text-gray-300 hover:text-white hover:border-primary whitespace-nowrap'
                  }
                >
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <Card
              key={recipe.id}
              className="bg-card border-border hover:border-primary transition-all cursor-pointer overflow-hidden group"
              onClick={() => onNavigate('recipe', recipe.id)}
            >
              {/* Image */}
              <div className="aspect-square bg-gradient-to-br from-secondary to-card flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-all" />
                <div className="text-6xl">🍸</div>
                {/* ABV Badge */}
                <div className="absolute top-3 right-3">
                  <Badge
                    variant="secondary"
                    className={
                      recipe.abv === 'high'
                        ? 'bg-red-900/80 text-red-300 border-red-700'
                        : recipe.abv === 'medium'
                        ? 'bg-yellow-900/80 text-yellow-300 border-yellow-700'
                        : 'bg-green-900/80 text-green-300 border-green-700'
                    }
                  >
                    {recipe.abv === 'high' && '높음'}
                    {recipe.abv === 'medium' && '보통'}
                    {recipe.abv === 'low' && '낮음'}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <CardHeader>
                <CardTitle className="text-white group-hover:text-primary transition-colors">
                  {recipe.name}
                </CardTitle>
                <p className="text-sm text-gray-400">{recipe.nameEn}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400 line-clamp-2 mb-3">
                  {recipe.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {recipe.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-secondary text-primary text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Taste Profile Mini */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">단맛</span>
                    <div className="flex-1 mx-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${recipe.taste.sweet * 10}%` }}
                      />
                    </div>
                    <span className="text-gray-400">{recipe.taste.sweet}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">신맛</span>
                    <div className="flex-1 mx-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${recipe.taste.sour * 10}%` }}
                      />
                    </div>
                    <span className="text-gray-400">{recipe.taste.sour}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">쓴맛</span>
                    <div className="flex-1 mx-2 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{ width: `${recipe.taste.bitter * 10}%` }}
                      />
                    </div>
                    <span className="text-gray-400">{recipe.taste.bitter}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-gray-500">
                  <span>❤️ {recipe.likes}</span>
                  <span>🍸 {recipe.glassware}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-gray-400">검색 결과가 없습니다</p>
            <Button
              variant="outline"
              className="mt-4 border-border text-gray-300"
              onClick={() => {
                setSearchQuery('');
                setFilterAbv('all');
                setFilterBase('all');
              }}
            >
              필터 초기화
            </Button>
          </div>
        )}

        {/* Results Count */}
        {filteredRecipes.length > 0 && (
          <div className="text-center mt-8 text-sm text-gray-400">
            총 {filteredRecipes.length}개의 레시피
          </div>
        )}
      </div>
    </div>
  );
}
