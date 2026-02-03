import { ArrowRight, Bot, Package, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { PageType, Recipe, Post } from '@/lib/types';

interface HomePageProps {
  onNavigate: (page: PageType, id?: string) => void;
  popularRecipes: Recipe[];
  popularPosts: Post[];
}

export function HomePage({ onNavigate, popularRecipes, popularPosts }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-alt">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl text-white">
            당신만의 완벽한 칵테일을<br />
            <span className="text-primary">AI와 함께 찾아보세요</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            보유한 재료로 만들 수 있는 칵테일 추천부터<br />
            전문가들과의 레시피 공유까지
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary-hover text-lg px-8"
              onClick={() => onNavigate('chat')}
            >
              <Bot className="mr-2 h-5 w-5" />
              AI 상담 시작하기
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8"
              onClick={() => onNavigate('ingredients')}
            >
              <Package className="mr-2 h-5 w-5" />
              내 재료 등록하기
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="bg-card border-border hover:border-primary transition-all cursor-pointer"
            onClick={() => onNavigate('chat')}>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                <Bot className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-white">AI 칵테일 상담</CardTitle>
              <CardDescription className="text-gray-400">
                취향과 보유 재료에 맞는 칵테일을 AI가 추천해드립니다
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card border-border hover:border-primary transition-all cursor-pointer"
            onClick={() => onNavigate('ingredients')}>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                <Package className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-white">재료 관리</CardTitle>
              <CardDescription className="text-gray-400">
                사진으로 간편하게 재료를 등록하고 관리하세요
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card border-border hover:border-primary transition-all cursor-pointer"
            onClick={() => onNavigate('community')}>
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-white">커뮤니티</CardTitle>
              <CardDescription className="text-gray-400">
                칵테일 애호가들과 레시피와 경험을 공유하세요
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Popular Recipes */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl text-white mb-1">인기 레시피</h2>
              <p className="text-gray-400">지금 많은 사람들이 만들고 있어요</p>
            </div>
            <Button 
              variant="ghost" 
              className="text-primary hover:text-primary-hover"
              onClick={() => onNavigate('recipes')}
            >
              더보기 <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularRecipes.slice(0, 3).map((recipe) => (
              <Card 
                key={recipe.id}
                className="bg-card border-border hover:border-primary transition-all cursor-pointer overflow-hidden group"
                onClick={() => onNavigate('recipe', recipe.id)}
              >
                <div className="aspect-square bg-gradient-to-br from-secondary to-card flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-all" />
                  <div className="text-6xl">🍸</div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white">{recipe.name}</CardTitle>
                  <CardDescription className="text-gray-400 line-clamp-2">
                    {recipe.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {recipe.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-secondary text-primary text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Posts */}
      <section className="container mx-auto px-4 py-12 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl text-white mb-1">커뮤니티 인기글</h2>
              <p className="text-gray-400">칵테일 애호가들의 이야기</p>
            </div>
            <Button 
              variant="ghost" 
              className="text-primary hover:text-primary-hover"
              onClick={() => onNavigate('community')}
            >
              더보기 <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-4">
            {popularPosts.slice(0, 3).map((post) => (
              <Card 
                key={post.id}
                className="bg-card border-border hover:border-primary transition-all cursor-pointer"
                onClick={() => onNavigate('post-detail', post.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="border-primary text-primary text-xs">
                          {post.category}
                        </Badge>
                        {post.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="bg-secondary text-gray-300 text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <h3 className="text-lg text-white mb-2">{post.title}</h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-3">{post.content}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{post.author.name}</span>
                        <span>·</span>
                        <span>{new Date(post.createdAt).toLocaleDateString('ko-KR')}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          {post.likes}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}