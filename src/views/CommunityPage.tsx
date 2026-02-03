import { useState } from 'react';
import { Plus, Search, TrendingUp, Clock, MessageSquare, Heart, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Post, PageType } from '@/lib/types';

interface CommunityPageProps {
  posts: Post[];
  onNavigate: (page: PageType, id?: string) => void;
}

export function CommunityPage({ posts, onNavigate }: CommunityPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'trending' | 'latest'>('trending');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'All Posts' },
    { value: 'gin', label: 'Gin' },
    { value: 'rum', label: 'Rum' },
    { value: 'whiskey', label: 'Whiskey' },
    { value: 'mocktail', label: 'Mocktail' },
    { value: 'technique', label: 'Technique' },
    { value: 'discussion', label: 'Discussion' },
  ];

  const filteredPosts = posts
    .filter((post) => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'all' || post.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'trending') return b.likes - a.likes;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-alt">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">Community Board</h1>
          <p className="text-gray-400">
            Discover new mixes, share your experiments, and discuss the art of cocktails with fellow enthusiasts.
          </p>
        </div>

        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border text-white placeholder:text-gray-500"
            />
          </div>
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-border text-gray-300">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  {sortBy === 'trending' ? 'Trending' : 'Latest'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-card border-border">
                <DropdownMenuItem
                  onClick={() => setSortBy('trending')}
                  className="text-gray-300 hover:text-white cursor-pointer"
                >
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Trending
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setSortBy('latest')}
                  className="text-gray-300 hover:text-white cursor-pointer"
                >
                  <Clock className="mr-2 h-4 w-4" />
                  Latest
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              onClick={() => onNavigate('post-create')}
              className="bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Plus className="mr-2 h-4 w-4" />
              Create Post
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-gray-400">FILTERS:</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={filterCategory === category.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterCategory(category.value)}
                className={
                  filterCategory === category.value
                    ? 'bg-primary text-primary-foreground hover:bg-primary-hover whitespace-nowrap'
                    : 'border-border text-gray-300 hover:text-white hover:border-primary whitespace-nowrap'
                }
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <Card
              key={post.id}
              className="bg-card border-border hover:border-primary transition-all cursor-pointer overflow-hidden group"
              onClick={() => onNavigate('post-detail', post.id)}
            >
              {/* Image */}
              <div className="aspect-video bg-gradient-to-br from-secondary to-card relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-all" />
                <div className="absolute top-3 left-3">
                  <Badge
                    variant="secondary"
                    className="bg-background/80 backdrop-blur-sm border-primary text-primary text-xs uppercase"
                  >
                    {post.category}
                  </Badge>
                </div>
                <div className="absolute inset-0 flex items-center justify-center text-6xl">
                  {post.category === 'whiskey' && '🥃'}
                  {post.category === 'gin' && '🍸'}
                  {post.category === 'rum' && '🍹'}
                  {post.category === 'mocktail' && '🍊'}
                  {post.category === 'technique' && '🔪'}
                  {post.category === 'discussion' && '💭'}
                </div>
              </div>

              {/* Content */}
              <CardContent className="p-5">
                <h3 className="text-lg text-white mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-400 line-clamp-2 mb-4">{post.content}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-secondary text-gray-400 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs text-primary-foreground">
                      {post.author.name.charAt(0)}
                    </div>
                    <span className="text-xs text-gray-400">@{post.author.name}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {post.comments}
                    </span>
                  </div>
                </div>

                {/* Date */}
                <div className="text-xs text-gray-500 mt-2">
                  {new Date(post.createdAt).toLocaleDateString('ko-KR', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-gray-400">검색 결과가 없습니다</p>
          </div>
        )}

        {/* Load More */}
        {filteredPosts.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" className="border-border text-gray-300">
              Load More Posts
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
