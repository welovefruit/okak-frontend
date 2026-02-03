'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, User, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useApp } from '@/lib/context';

const navItems = [
  { label: '홈', href: '/' },
  { label: 'AI 칵테일 상담', href: '/chat' },
  { label: '레시피', href: '/recipes' },
  { label: '재료 관리', href: '/ingredients' },
  { label: '커뮤니티', href: '/community' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { isLoggedIn, user, logout } = useApp();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background border-border">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 2h10v2H7V2zm0 18h10v2H7v-2zm2-16h6v16H9V4zm-2 8h2v2H7v-2zm10 0h2v2h-2v-2z"/>
            </svg>
          </div>
          <span className="text-xl text-white">Mixology Hub</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Button
              key={item.href}
              variant={pathname === item.href ? 'secondary' : 'ghost'}
              asChild
              className={
                pathname === item.href
                  ? 'text-primary hover:text-primary'
                  : 'text-gray-300 hover:text-white'
              }
            >
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>

        {/* User Menu / Login */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                <div className="px-2 py-1.5">
                  <p className="text-sm text-white">{user.name}</p>
                  <p className="text-xs text-gray-400">칵테일 애호가</p>
                </div>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem asChild className="text-gray-300 hover:text-white focus:text-white cursor-pointer">
                  <Link href="/mypage">
                    <User className="mr-2 h-4 w-4" />
                    마이페이지
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="text-gray-300 hover:text-white focus:text-white cursor-pointer">
                  <Link href="/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    설정
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border" />
                <DropdownMenuItem 
                  onClick={handleLogout}
                  className="text-red-400 hover:text-red-300 focus:text-red-300 cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  로그아웃
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-hover">
              <Link href="/login">로그인</Link>
            </Button>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-gray-300">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-border">
              <nav className="flex flex-col gap-2 mt-8">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    variant={pathname === item.href ? 'secondary' : 'ghost'}
                    asChild
                    className={
                      pathname === item.href
                        ? 'justify-start text-primary'
                        : 'justify-start text-gray-300'
                    }
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}
                {isLoggedIn && (
                  <>
                    <div className="my-2 h-px bg-border" />
                    <Button variant="ghost" asChild className="justify-start text-gray-300">
                      <Link href="/mypage">
                        <User className="mr-2 h-4 w-4" />
                        마이페이지
                      </Link>
                    </Button>
                    <Button variant="ghost" asChild className="justify-start text-gray-300">
                      <Link href="/settings">
                        <Settings className="mr-2 h-4 w-4" />
                        설정
                      </Link>
                    </Button>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
