import { FileText, Package, Settings, LogOut, Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import type { User, Post, Ingredient, PageType } from '@/lib/types';

interface MyPageProps {
  user: User;
  myPosts: Post[];
  myIngredients: Ingredient[];
  onNavigate: (page: PageType, id?: string) => void;
  onLogout: () => void;
}

export function MyPage({ user, myPosts, myIngredients, onNavigate, onLogout }: MyPageProps) {
  const selectedIngredients = myIngredients.filter((i) => i.selected);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a2f2f] to-[#0a1f2f]">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">마이페이지</h1>
          <p className="text-gray-400">내 활동과 정보를 관리하세요</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <CardContent className="p-6 text-center">
                <Avatar className="h-24 w-24 mx-auto mb-4">
                  <AvatarFallback className="bg-[#00d9d9] text-[#0a2f2f] text-3xl">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl text-white mb-1">{user.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{user.email}</p>
                <Badge variant="secondary" className="bg-[#00d9d9]/10 text-[#00d9d9] border border-[#00d9d9]">
                  칵테일 애호가
                </Badge>

                <Separator className="my-6 bg-[#1a4f4f]" />

                <div className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start border-[#1a4f4f] text-gray-300 hover:text-white"
                    onClick={() => onNavigate('settings')}
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    설정
                  </Button>

                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start border-[#1a4f4f] text-red-400 hover:text-red-300"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        로그아웃
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-[#0f3a3a] border-[#1a4f4f]">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-white">로그아웃</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                          정말 로그아웃하시겠습니까?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="border-[#1a4f4f] text-gray-300">
                          취소
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={onLogout}
                          className="bg-[#00d9d9] text-[#0a2f2f] hover:bg-[#00bfbf]"
                        >
                          로그아웃
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#00d9d9]/10 flex items-center justify-center">
                      <Coins className="h-6 w-6 text-[#00d9d9]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">AI 토큰</div>
                      <div className="text-2xl text-white">{user.tokens} / 5</div>
                    </div>
                  </div>
                  <Progress value={(user.tokens / 5) * 100} className="mt-3" />
                  <p className="text-xs text-gray-500 mt-2">자정에 충전됩니다</p>
                </CardContent>
              </Card>

              <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#00d9d9]/10 flex items-center justify-center">
                      <Package className="h-6 w-6 text-[#00d9d9]" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">보유 재료</div>
                      <div className="text-2xl text-white">{selectedIngredients.length}개</div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-3 text-[#00d9d9] hover:text-[#00bfbf]"
                    onClick={() => onNavigate('ingredients')}
                  >
                    재료 관리 →
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Ingredients Summary */}
            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  보유 재료
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#00d9d9]"
                    onClick={() => onNavigate('ingredients')}
                  >
                    전체보기
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedIngredients.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedIngredients.slice(0, 8).map((ingredient) => (
                      <Badge
                        key={ingredient.id}
                        variant="secondary"
                        className="bg-[#1a4f4f] text-gray-300"
                      >
                        {ingredient.name}
                      </Badge>
                    ))}
                    {selectedIngredients.length > 8 && (
                      <Badge variant="secondary" className="bg-[#1a4f4f] text-gray-400">
                        +{selectedIngredients.length - 8}개 더보기
                      </Badge>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400 mb-2">등록된 재료가 없습니다</p>
                    <Button
                      size="sm"
                      className="bg-[#00d9d9] text-[#0a2f2f] hover:bg-[#00bfbf]"
                      onClick={() => onNavigate('ingredients')}
                    >
                      재료 등록하기
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* My Posts */}
            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  내가 작성한 게시글
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-[#00d9d9]"
                    onClick={() => onNavigate('community')}
                  >
                    전체보기
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {myPosts.length > 0 ? (
                  <div className="space-y-3">
                    {myPosts.slice(0, 5).map((post) => (
                      <div
                        key={post.id}
                        className="p-4 rounded-lg bg-[#0a2f2f] border border-[#1a4f4f] hover:border-[#00d9d9] transition-colors cursor-pointer"
                        onClick={() => onNavigate('post-detail', post.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-white">{post.title}</h4>
                          <Badge variant="outline" className="border-[#00d9d9] text-[#00d9d9] text-xs">
                            {post.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-400 line-clamp-2 mb-2">{post.content}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{new Date(post.createdAt).toLocaleDateString('ko-KR')}</span>
                          <span>좋아요 {post.likes}</span>
                          <span>댓글 {post.comments}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400 mb-2">작성한 게시글이 없습니다</p>
                    <Button
                      size="sm"
                      className="bg-[#00d9d9] text-[#0a2f2f] hover:bg-[#00bfbf]"
                      onClick={() => onNavigate('post-create')}
                    >
                      게시글 작성하기
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Account Info */}
            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <CardHeader>
                <CardTitle className="text-white">계정 정보</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">가입일</span>
                  <span className="text-white">
                    {new Date(user.createdAt).toLocaleDateString('ko-KR')}
                  </span>
                </div>
                <Separator className="bg-[#1a4f4f]" />
                <div className="flex justify-between">
                  <span className="text-gray-400">이메일</span>
                  <span className="text-white">{user.email}</span>
                </div>
                <Separator className="bg-[#1a4f4f]" />
                <div className="pt-2">
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full border-red-900 text-red-400 hover:bg-red-900/20"
                      >
                        계정 삭제
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-[#0f3a3a] border-[#1a4f4f]">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-white">계정 삭제</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                          계정을 삭제하면 모든 데이터가 영구적으로 삭제되며 복구할 수 없습니다.
                          정말로 계정을 삭제하시겠습니까?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="border-[#1a4f4f] text-gray-300">
                          취소
                        </AlertDialogCancel>
                        <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                          삭제
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
