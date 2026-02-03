import { useState } from 'react';
import { Camera, Upload, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Ingredient, PageType } from '@/lib/types';

interface IngredientsAIPageProps {
  onNavigate: (page: PageType) => void;
  onAddIngredients: (ingredientIds: string[]) => void;
}

export function IngredientsAIPage({ onNavigate, onAddIngredients }: IngredientsAIPageProps) {
  const [step, setStep] = useState<'upload' | 'processing' | 'confirm'>('upload');
  const [recognizedIngredients, setRecognizedIngredients] = useState<Ingredient[]>([]);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);

  const handleFileUpload = () => {
    setStep('processing');
    // Simulate AI processing
    setTimeout(() => {
      setRecognizedIngredients([
        { id: '1', name: '보드카', nameEn: 'Vodka', category: 'spirit', image: '', selected: true },
        { id: '6', name: '라임', nameEn: 'Lime', category: 'garnish', image: '', selected: true },
        { id: '9', name: '오렌지 주스', nameEn: 'Orange Juice', category: 'mixer', image: '', selected: true },
      ]);
      setStep('confirm');
    }, 2000);
  };

  const handleCameraCapture = () => {
    setShowPermissionDialog(true);
  };

  const handlePermissionGranted = () => {
    setShowPermissionDialog(false);
    handleFileUpload();
  };

  const handleToggleIngredient = (id: string) => {
    setRecognizedIngredients((prev) =>
      prev.map((ing) => (ing.id === id ? { ...ing, selected: !ing.selected } : ing))
    );
  };

  const handleConfirm = () => {
    const selectedIds = recognizedIngredients.filter((i) => i.selected).map((i) => i.id);
    onAddIngredients(selectedIds);
    onNavigate('ingredients');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a2f2f] to-[#0a1f2f]">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => onNavigate('ingredients')}
            className="text-gray-400 hover:text-white mb-4 -ml-4"
          >
            ← 돌아가기
          </Button>
          <h1 className="text-3xl text-white mb-2">AI 재료 인식</h1>
          <p className="text-gray-400">사진을 업로드하면 AI가 재료를 자동으로 인식합니다</p>
        </div>

        {/* Upload Step */}
        {step === 'upload' && (
          <div className="space-y-6">
            <Card className="bg-[#0f3a3a] border-[#1a4f4f] border-dashed">
              <div className="p-12 text-center">
                <div className="text-6xl mb-6">📸</div>
                <h3 className="text-xl text-white mb-2">재료 사진 업로드</h3>
                <p className="text-gray-400 mb-6">
                  병이 잘 보이도록 촬영하면 인식률이 높아집니다
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-[#00d9d9] text-[#0a2f2f] hover:bg-[#00bfbf]"
                    onClick={handleCameraCapture}
                  >
                    <Camera className="mr-2 h-5 w-5" />
                    카메라로 촬영
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-[#00d9d9] text-[#00d9d9] hover:bg-[#00d9d9] hover:text-[#0a2f2f]"
                    onClick={handleFileUpload}
                  >
                    <Upload className="mr-2 h-5 w-5" />
                    사진 업로드
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <div className="p-6">
                <h4 className="text-white mb-4">💡 촬영 팁</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• 라벨이 선명하게 보이도록 촬영해주세요</li>
                  <li>• 밝은 곳에서 촬영하면 인식률이 높아집니다</li>
                  <li>• 한 번에 여러 병을 촬영할 수 있습니다</li>
                  <li>• 인식이 잘 안되면 수동으로 추가할 수 있습니다</li>
                </ul>
              </div>
            </Card>
          </div>
        )}

        {/* Processing Step */}
        {step === 'processing' && (
          <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
            <div className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-6 border-4 border-[#00d9d9] border-t-transparent rounded-full animate-spin" />
              <h3 className="text-xl text-white mb-2">재료를 인식하고 있습니다...</h3>
              <p className="text-gray-400">잠시만 기다려주세요</p>
            </div>
          </Card>
        )}

        {/* Confirm Step */}
        {step === 'confirm' && (
          <div className="space-y-6">
            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-[#00d9d9] rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5 text-[#0a2f2f]" />
                  </div>
                  <h3 className="text-xl text-white">인식 완료</h3>
                </div>
                <p className="text-gray-400 mb-6">
                  {recognizedIngredients.length}개의 재료를 찾았습니다. 확인 후 저장해주세요.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recognizedIngredients.map((ingredient) => (
                    <Card
                      key={ingredient.id}
                      className={`cursor-pointer transition-all ${
                        ingredient.selected
                          ? 'bg-[#00d9d9]/10 border-[#00d9d9]'
                          : 'bg-[#0a2f2f] border-[#1a4f4f]'
                      }`}
                      onClick={() => handleToggleIngredient(ingredient.id)}
                    >
                      <div className="p-4 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#1a4f4f] to-[#0f3a3a] flex items-center justify-center text-3xl">
                          {ingredient.category === 'spirit' && '🥃'}
                          {ingredient.category === 'mixer' && '🧃'}
                          {ingredient.category === 'garnish' && '🍋'}
                        </div>
                        <div className="flex-1">
                          <div className="text-white mb-1">{ingredient.name}</div>
                          <div className="text-sm text-gray-400">{ingredient.nameEn}</div>
                        </div>
                        {ingredient.selected && (
                          <div className="w-6 h-6 bg-[#00d9d9] rounded-full flex items-center justify-center">
                            <Check className="h-4 w-4 text-[#0a2f2f]" />
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setStep('upload')}
                    className="flex-1 border-[#1a4f4f] text-gray-300"
                  >
                    다시 촬영
                  </Button>
                  <Button
                    onClick={handleConfirm}
                    className="flex-1 bg-[#00d9d9] text-[#0a2f2f] hover:bg-[#00bfbf]"
                  >
                    저장하기
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
              <div className="p-6">
                <p className="text-sm text-gray-400">
                  💡 잘못 인식된 재료는 클릭하여 제외할 수 있습니다
                </p>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Camera Permission Dialog */}
      <Dialog open={showPermissionDialog} onOpenChange={setShowPermissionDialog}>
        <DialogContent className="bg-[#0f3a3a] border-[#1a4f4f]">
          <DialogHeader>
            <DialogTitle className="text-white">카메라 접근 권한</DialogTitle>
            <DialogDescription className="text-gray-400">
              사진을 촬영하려면 카메라 접근 권한이 필요합니다.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 text-center">
            <Camera className="h-16 w-16 text-[#00d9d9] mx-auto mb-4" />
            <p className="text-sm text-gray-400">
              브라우저에서 카메라 사용을 허용해주세요
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowPermissionDialog(false)}
              className="border-[#1a4f4f] text-gray-300"
            >
              취소
            </Button>
            <Button
              onClick={handlePermissionGranted}
              className="bg-[#00d9d9] text-[#0a2f2f] hover:bg-[#00bfbf]"
            >
              허용
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
