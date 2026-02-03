'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Image, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const categories = [
  { value: 'whiskey', label: 'Whiskey' },
  { value: 'gin', label: 'Gin' },
  { value: 'rum', label: 'Rum' },
  { value: 'mocktail', label: 'Mocktail' },
  { value: 'technique', label: 'Technique' },
  { value: 'discussion', label: 'Discussion' },
];

export default function PostCreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim()) && tags.length < 5) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = () => {
    router.push('/community');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background-alt">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            asChild
            className="text-gray-400 hover:text-white mb-4 -ml-4"
          >
            <Link href="/community">
              <ChevronLeft className="mr-1 h-4 w-4" />
              취소
            </Link>
          </Button>
          <h1 className="text-3xl text-white mb-2">새 게시글 작성</h1>
          <p className="text-gray-400">칵테일 레시피나 경험을 공유해보세요</p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Category */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Label htmlFor="category" className="text-gray-300 mb-2 block">
                카테고리
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="bg-background border-border text-white">
                  <SelectValue placeholder="카테고리를 선택하세요" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {categories.map((cat) => (
                    <SelectItem
                      key={cat.value}
                      value={cat.value}
                      className="text-gray-300 hover:text-white focus:text-white"
                    >
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Title */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Label htmlFor="title" className="text-gray-300 mb-2 block">
                제목
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="게시글 제목을 입력하세요"
                className="bg-background border-border text-white placeholder:text-gray-500"
              />
            </CardContent>
          </Card>

          {/* Content */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Label htmlFor="content" className="text-gray-300 mb-2 block">
                내용
              </Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="칵테일 레시피, 제작 과정, 팁 등을 자유롭게 작성해주세요"
                className="bg-background border-border text-white placeholder:text-gray-500 min-h-[300px]"
              />
              <p className="text-xs text-gray-500 mt-2">
                마크다운 문법을 사용할 수 있습니다
              </p>
            </CardContent>
          </Card>

          {/* Images */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Label className="text-gray-300 mb-2 block">이미지</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <Image className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 mb-1">클릭하거나 드래그하여 이미지 업로드</p>
                <p className="text-xs text-gray-500">PNG, JPG (최대 5MB)</p>
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <Label htmlFor="tags" className="text-gray-300 mb-2 block">
                태그 (최대 5개)
              </Label>
              <div className="flex gap-2 mb-3">
                <Input
                  id="tags"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="태그를 입력하고 Enter"
                  className="bg-background border-border text-white placeholder:text-gray-500"
                  disabled={tags.length >= 5}
                />
                <Button
                  onClick={handleAddTag}
                  disabled={tags.length >= 5}
                  className="bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  추가
                </Button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-secondary text-gray-300 pr-1"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="ml-2 hover:text-white"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              asChild
              className="flex-1 border-border text-gray-300"
            >
              <Link href="/community">취소</Link>
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!title || !content || !category}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              게시하기
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

