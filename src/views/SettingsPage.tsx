import { useState } from 'react';
import { ChevronLeft, Bell, Moon, Globe, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { PageType, User } from '@/lib/types';

interface SettingsPageProps {
  user: User;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
}

export function SettingsPage({ user, onNavigate, onLogout }: SettingsPageProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState('ko');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a2f2f] to-[#0a1f2f]">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <Button
          variant="ghost"
          onClick={() => onNavigate('mypage')}
          className="text-gray-400 hover:text-white mb-6 -ml-4"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          돌아가기
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2">설정</h1>
          <p className="text-gray-400">서비스 이용 환경을 설정하세요</p>
        </div>

        <div className="space-y-6">
          {/* Notifications */}
          <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00d9d9]/10 flex items-center justify-center">
                  <Bell className="h-5 w-5 text-[#00d9d9]" />
                </div>
                <div>
                  <CardTitle className="text-white">알림</CardTitle>
                  <CardDescription className="text-gray-400">
                    알림 설정을 관리합니다
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="push-notifications" className="text-gray-300">푸시 알림</Label>
                  <p className="text-sm text-gray-500">새로운 댓글과 좋아요 알림</p>
                </div>
                <Switch
                  id="push-notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>
              <Separator className="bg-[#1a4f4f]" />
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-notifications" className="text-gray-300">이메일 알림</Label>
                  <p className="text-sm text-gray-500">주간 뉴스레터 및 업데이트</p>
                </div>
                <Switch id="email-notifications" />
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00d9d9]/10 flex items-center justify-center">
                  <Moon className="h-5 w-5 text-[#00d9d9]" />
                </div>
                <div>
                  <CardTitle className="text-white">테마</CardTitle>
                  <CardDescription className="text-gray-400">
                    화면 표시 설정
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="dark-mode" className="text-gray-300">다크 모드</Label>
                  <p className="text-sm text-gray-500">어두운 테마 사용</p>
                </div>
                <Switch
                  id="dark-mode"
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>
            </CardContent>
          </Card>

          {/* Language */}
          <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00d9d9]/10 flex items-center justify-center">
                  <Globe className="h-5 w-5 text-[#00d9d9]" />
                </div>
                <div>
                  <CardTitle className="text-white">언어</CardTitle>
                  <CardDescription className="text-gray-400">
                    서비스 표시 언어 선택
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="bg-[#0a2f2f] border-[#1a4f4f] text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#0f3a3a] border-[#1a4f4f]">
                  <SelectItem value="ko" className="text-gray-300">한국어</SelectItem>
                  <SelectItem value="en" className="text-gray-300">English</SelectItem>
                  <SelectItem value="ja" className="text-gray-300">日本語</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Privacy */}
          <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#00d9d9]/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-[#00d9d9]" />
                </div>
                <div>
                  <CardTitle className="text-white">개인정보 및 보안</CardTitle>
                  <CardDescription className="text-gray-400">
                    계정 보안 및 개인정보 관리
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start border-[#1a4f4f] text-gray-300"
              >
                비밀번호 변경
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-[#1a4f4f] text-gray-300"
              >
                연결된 소셜 계정 관리
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start border-[#1a4f4f] text-gray-300"
              >
                개인정보 다운로드
              </Button>
            </CardContent>
          </Card>

          {/* About */}
          <Card className="bg-[#0f3a3a] border-[#1a4f4f]">
            <CardHeader>
              <CardTitle className="text-white">앱 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">버전</span>
                <span className="text-white">1.0.0</span>
              </div>
              <Separator className="bg-[#1a4f4f]" />
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-300 hover:text-white p-0"
              >
                이용약관
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-300 hover:text-white p-0"
              >
                개인정보 처리방침
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-300 hover:text-white p-0"
              >
                오픈소스 라이선스
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}