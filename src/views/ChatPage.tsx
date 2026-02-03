import { useState, useRef, useEffect } from 'react';
import { Send, Plus, HelpCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import type { ChatMessage, Recipe, PageType } from '@/lib/types';

interface ChatPageProps {
  tokens: number;
  onNavigate: (page: PageType, id?: string) => void;
}

export function ChatPage({ tokens, onNavigate }: ChatPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome back! Ready to mix something up? Ask me anything about cocktails. Try asking: "What can I make with Gin and Campari?"',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [considerIngredients, setConsiderIngredients] = useState(false);
  const [showGuideDialog, setShowGuideDialog] = useState(false);
  const [showTokenDialog, setShowTokenDialog] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    if (tokens <= 0) {
      setShowTokenDialog(true);
      return;
    }

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const mockRecipe: Recipe = {
        id: '2',
        name: 'The Southside',
        nameEn: 'The Southside',
        image: '',
        description: '상쾌하고 민트향이 가득한 진 모히또',
        abv: 'medium',
        taste: { sweet: 5, sour: 7, bitter: 2 },
        tags: ['상쾌함', '민트', '여름'],
        glassware: 'Coupe',
        tools: ['셰이커', '스트레이너'],
        ingredients: [
          { ingredientId: '2', amount: '60ml' },
          { ingredientId: '13', amount: '30ml' },
          { ingredientId: '11', amount: '15ml' },
          { ingredientId: '8', amount: '6-8장' },
        ],
        instructions: [
          '셰이커에 모든 재료를 넣는다',
          '얼음을 넣고 강하게 셰이킹한다',
          '쿠페 글라스에 더블 스트레인한다',
          '민트 잎으로 장식한다',
        ],
        likes: 89,
      };

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'That sounds perfect for a warm evening. Here is a great option for you: The Southside. It is fresh, minty, and perfectly balanced—often described as a gin mojito.',
        recipe: mockRecipe,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);
  };

  const quickPrompts = [
    '진으로 만들 수 있는 칵테일 알려줘',
    '파티에 어울리는 칵테일 추천해줘',
  ];

  return (
    <div className="h-[calc(100vh-4rem)] bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border bg-background">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-full flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-white">AI Mixologist</h2>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <span className="text-primary">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs text-gray-400">Tokens Remaining</div>
              <div className="text-sm text-white">{tokens} / 5</div>
            </div>
            <Progress value={(tokens / 5) * 100} className="w-20 h-2 hidden sm:block" />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowGuideDialog(true)}
              className="text-gray-400"
            >
              <HelpCircle className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center mr-3 flex-shrink-0">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
              )}
              <div className={`max-w-[80%] ${message.role === 'user' ? 'text-right' : ''}`}>
                <div
                  className={`inline-block px-4 py-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-gray-200 border border-border'
                  }`}
                >
                  {message.content}
                </div>

                {message.recipe && (
                  <Card className="mt-3 bg-card border-border overflow-hidden inline-block w-full max-w-md">
                    <div className="flex">
                      <div className="w-32 h-32 bg-gradient-to-br from-secondary to-card flex items-center justify-center text-5xl flex-shrink-0">
                        🍸
                      </div>
                      <div className="flex-1 p-4">
                        <h4 className="text-white mb-1">{message.recipe.name}</h4>
                        <div className="flex flex-wrap gap-1 mb-2">
                          <Badge variant="secondary" className="bg-green-900/30 text-green-400 text-xs">
                            REFRESHING
                          </Badge>
                          <Badge variant="secondary" className="bg-yellow-900/30 text-yellow-400 text-xs">
                            SOUR
                          </Badge>
                          <Badge variant="secondary" className="bg-blue-900/30 text-blue-400 text-xs">
                            22% ABV
                          </Badge>
                        </div>
                        <div className="text-xs text-gray-400 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">GLASSWARE</span>
                            <span>🍸 {message.recipe.glassware}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-500">METHOD</span>
                            <span>🥃 Shake & Strain</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="border-t border-border bg-background/50 p-3">
                      <div className="text-xs text-gray-400 mb-2">INGREDIENTS</div>
                      <div className="space-y-1 text-xs text-gray-300 mb-3">
                        <div className="flex justify-between">
                          <span>Gin</span>
                          <span className="text-primary">60ml</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Lime Juice</span>
                          <span className="text-primary">30ml</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Simple Syrup</span>
                          <span className="text-primary">15ml</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fresh Mint Leaves</span>
                          <span className="text-primary">6-8장</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary"
                        onClick={() => onNavigate('recipe', message.recipe!.id)}
                      >
                        레시피 자세히 보기 →
                      </Button>
                    </div>
                  </Card>
                )}

                <div className="text-xs text-gray-500 mt-1">
                  {message.timestamp.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-3 flex-shrink-0">
                  <span className="text-primary-foreground text-xs font-medium">You</span>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-background">
        <div className="container mx-auto px-4 py-4 max-w-4xl">
          <div className="flex items-center gap-2 mb-3">
            <Switch
              id="consider-ingredients"
              checked={considerIngredients}
              onCheckedChange={setConsiderIngredients}
            />
            <Label htmlFor="consider-ingredients" className="text-sm text-gray-400 cursor-pointer">
              Consider my ingredients (Pantry Mode)
            </Label>
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-gray-400 flex-shrink-0">
              <Plus className="h-5 w-5" />
            </Button>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about a cocktail recipe..."
              className="flex-1 bg-card border-border text-white placeholder:text-gray-500"
            />
            <Button
              onClick={handleSend}
              className="bg-primary text-primary-foreground hover:bg-primary-hover flex-shrink-0"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex gap-2 mt-3 overflow-x-auto">
            {quickPrompts.map((prompt) => (
              <Button
                key={prompt}
                variant="outline"
                size="sm"
                onClick={() => setInput(prompt)}
                className="border-border text-gray-400 hover:text-white hover:border-primary whitespace-nowrap text-xs"
              >
                {prompt}
              </Button>
            ))}
          </div>

          <p className="text-xs text-center text-gray-500 mt-3">
            AI can make mistakes. Verify recipe safety instructions.
          </p>
        </div>
      </div>

      {/* Guide Dialog */}
      <Dialog open={showGuideDialog} onOpenChange={setShowGuideDialog}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-white">AI 칵테일 상담 가이드</DialogTitle>
            <DialogDescription className="text-gray-400">
              AI에게 이렇게 질문해보세요
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="text-white mb-2">💡 추천 질문 예시</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• "진과 토닉으로 만들 수 있는 칵테일은?"</li>
                <li>• "파티에 어울리는 달콤한 칵테일 추천해줘"</li>
                <li>• "도수가 낮은 칵테일이 좋아"</li>
                <li>• "모히또 만드는 법 알려줘"</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-2">🎯 보유 재료 고려 모드</h4>
              <p className="text-sm text-gray-400">
                "Consider my ingredients" 옵션을 켜면 등록한 재료로 만들 수 있는 칵테일만 추천합니다.
              </p>
            </div>
            <div>
              <h4 className="text-white mb-2">🪙 토큰 사용</h4>
              <p className="text-sm text-gray-400">
                기본 5개 토큰이 제공되며, 질문 시 1개씩 차감됩니다. 토큰은 매일 자정에 충전됩니다.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Token Depleted Dialog */}
      <Dialog open={showTokenDialog} onOpenChange={setShowTokenDialog}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-white">토큰이 모두 소진되었습니다</DialogTitle>
            <DialogDescription className="text-gray-400">
              AI 상담 토큰을 모두 사용하셨습니다
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-center">
            <div className="text-4xl mb-4">🪙</div>
            <p className="text-gray-300 mb-2">오늘의 토큰을 모두 사용했습니다</p>
            <p className="text-sm text-gray-400">
              내일 자정(00:00)에 5개의 토큰이 충전됩니다
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
