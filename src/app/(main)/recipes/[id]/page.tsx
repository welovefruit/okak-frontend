'use client';

import { use } from 'react';
import Link from 'next/link';
import { Heart, Share2, Bookmark, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useApp } from '@/lib/context';

export default function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { recipes } = useApp();
  const recipe = recipes.find((r) => r.id === id) || recipes[0];

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-gray-400">레시피를 찾을 수 없습니다</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-alt">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          asChild
          className="text-gray-400 hover:text-white mb-6 -ml-4"
        >
          <Link href="/recipes">
            <ChevronLeft className="mr-1 h-4 w-4" />
            돌아가기
          </Link>
        </Button>

        {/* Hero */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-secondary to-card flex items-center justify-center overflow-hidden">
            <div className="text-9xl">🍸</div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex gap-2 mb-3">
              {recipe.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-secondary text-primary">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl text-white mb-2">{recipe.name}</h1>
            <p className="text-xl text-gray-400 mb-6">{recipe.nameEn}</p>
            <p className="text-gray-300 mb-6">{recipe.description}</p>

            <div className="flex gap-3 mb-6">
              <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary-hover">
                <Heart className="mr-2 h-4 w-4" />
                좋아요 {recipe.likes}
              </Button>
              <Button variant="outline" className="border-border text-gray-300">
                <Bookmark className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="border-border text-gray-300">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Taste Profile */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-white text-sm">맛 프로필</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">단맛</span>
                    <span className="text-primary">{recipe.taste.sweet}/10</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${recipe.taste.sweet * 10}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">신맛</span>
                    <span className="text-primary">{recipe.taste.sour}/10</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${recipe.taste.sour * 10}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">쓴맛</span>
                    <span className="text-primary">{recipe.taste.bitter}/10</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${recipe.taste.bitter * 10}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Details */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Ingredients */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-white">재료</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recipe.ingredients.map((ing, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-gray-300">재료 {idx + 1}</span>
                      <span className="text-primary">{ing.amount}</span>
                    </div>
                    {ing.alternatives && (
                      <div className="text-xs text-gray-500">
                        대체 가능: {ing.alternatives.join(', ')}
                      </div>
                    )}
                    {idx < recipe.ingredients.length - 1 && (
                      <Separator className="mt-3 bg-border" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tools & Glassware */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-white">도구 & 글라스</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm text-gray-400 mb-2">글라스</div>
                <div className="flex items-center gap-2">
                  <div className="text-2xl">🍸</div>
                  <span className="text-gray-300">{recipe.glassware}</span>
                </div>
              </div>
              <Separator className="bg-border" />
              <div>
                <div className="text-sm text-gray-400 mb-2">필요한 도구</div>
                <div className="flex flex-wrap gap-2">
                  {recipe.tools.map((tool) => (
                    <Badge key={tool} variant="secondary" className="bg-secondary text-gray-300">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator className="bg-border" />
              <div>
                <div className="text-sm text-gray-400 mb-2">도수</div>
                <Badge
                  variant="secondary"
                  className={
                    recipe.abv === 'high'
                      ? 'bg-red-900/30 text-red-400'
                      : recipe.abv === 'medium'
                      ? 'bg-yellow-900/30 text-yellow-400'
                      : 'bg-green-900/30 text-green-400'
                  }
                >
                  {recipe.abv === 'high' && '높음 (20%+)'}
                  {recipe.abv === 'medium' && '보통 (10-20%)'}
                  {recipe.abv === 'low' && '낮음 (~10%)'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card className="bg-card border-border md:col-span-2">
            <CardHeader>
              <CardTitle className="text-white">만드는 방법</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {recipe.instructions.map((instruction, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 border border-primary flex items-center justify-center text-primary">
                      {idx + 1}
                    </div>
                    <p className="text-gray-300 pt-1">{instruction}</p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Tips */}
        <Card className="mt-6 bg-card border-border">
          <CardContent className="p-6">
            <div className="flex gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-white mb-2">팁</h4>
                <p className="text-sm text-gray-400">
                  모든 재료를 미리 준비해두면 더 빠르고 정확하게 만들 수 있습니다. 
                  얼음은 깨끗하고 신선한 것을 사용하세요.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

