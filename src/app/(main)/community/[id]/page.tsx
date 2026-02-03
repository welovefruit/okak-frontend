'use client';

import { useState, use } from 'react';
import Link from 'next/link';
import { Heart, MessageSquare, Share2, Bookmark, ChevronLeft, Send, MoreVertical, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useApp } from '@/lib/context';
import type { Comment } from '@/lib/types';

export default function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { posts, user } = useApp();
  const post = posts.find((p) => p.id === id) || posts[0];

  const [comment, setComment] = useState('');
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      postId: post.id,
      content: '정말 멋진 레시피네요! 저도 한번 시도해봐야겠어요',
      author: { id: '10', name: '칵테일초보' },
      createdAt: new Date('2026-01-07T14:30:00'),
    },
    {
      id: '2',
      postId: post.id,
      content: '메이플 시럽 대신 꿀을 사용해도 될까요?',
      author: { id: '11', name: '위스키덕후' },
      createdAt: new Date('2026-01-07T15:45:00'),
    },
  ]);
  const [liked, setLiked] = useState(false);

  const handleAddComment = () => {
    if (!comment.trim()) return;
    
    const newComment: Comment = {
      id: Date.now().toString(),
      postId: post.id,
      content: comment,
      author: { id: user.id, name: user.name },
      createdAt: new Date(),
    };
    
    setComments([...comments, newComment]);
    setComment('');
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-gray-400">게시글을 찾을 수 없습니다</p>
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
          <Link href="/community">
            <ChevronLeft className="mr-1 h-4 w-4" />
            커뮤니티로 돌아가기
          </Link>
        </Button>

        {/* Post Content */}
        <Card className="bg-card border-border mb-6">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {post.author.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-white">{post.author.name}</div>
                  <div className="text-sm text-gray-400">
                    {new Date(post.createdAt).toLocaleDateString('ko-KR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-gray-400">
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-card border-border">
                  <DropdownMenuItem className="text-gray-300 hover:text-white cursor-pointer">
                    <Bookmark className="mr-2 h-4 w-4" />
                    저장하기
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-white cursor-pointer">
                    <Flag className="mr-2 h-4 w-4" />
                    신고하기
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Category & Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="outline" className="border-primary text-primary">
                {post.category}
              </Badge>
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-secondary text-gray-300">
                  {tag}
                </Badge>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-3xl text-white mb-4">{post.title}</h1>

            {/* Content */}
            <div className="text-gray-300 leading-relaxed mb-6 whitespace-pre-wrap">
              {post.content}
            </div>

            <Separator className="bg-border mb-6" />

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Button
                variant={liked ? 'default' : 'outline'}
                onClick={() => setLiked(!liked)}
                className={
                  liked
                    ? 'bg-primary text-primary-foreground hover:bg-primary-hover'
                    : 'border-border text-gray-300 hover:border-primary'
                }
              >
                <Heart className={`mr-2 h-4 w-4 ${liked ? 'fill-current' : ''}`} />
                {post.likes + (liked ? 1 : 0)}
              </Button>
              <Button variant="outline" className="border-border text-gray-300">
                <MessageSquare className="mr-2 h-4 w-4" />
                {comments.length}
              </Button>
              <Button variant="outline" className="border-border text-gray-300">
                <Share2 className="mr-2 h-4 w-4" />
                공유하기
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <h3 className="text-xl text-white mb-4">댓글 {comments.length}</h3>

            {/* Comment Input */}
            <div className="mb-6">
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="댓글을 입력하세요..."
                className="bg-background border-border text-white placeholder:text-gray-500 mb-3"
                rows={3}
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleAddComment}
                  className="bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  <Send className="mr-2 h-4 w-4" />
                  댓글 작성
                </Button>
              </div>
            </div>

            <Separator className="bg-border mb-6" />

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-secondary text-gray-300">
                      {c.author.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white">{c.author.name}</span>
                      <span className="text-xs text-gray-500">
                        {new Date(c.createdAt).toLocaleDateString('ko-KR')}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-2">{c.content}</p>
                    <div className="flex items-center gap-3">
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                        답글
                      </Button>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-auto p-0">
                        <Heart className="mr-1 h-3 w-3" />
                        좋아요
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {comments.length === 0 && (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">아직 댓글이 없습니다</p>
                <p className="text-sm text-gray-500">첫 댓글을 남겨보세요!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

