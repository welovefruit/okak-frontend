import type { Metadata } from 'next';
import { QueryProvider } from '@/lib/query-provider';
import { AppProvider } from '@/lib/context';
import { Toaster } from '@/components/ui/sonner';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'OKAK - Cocktail Recipe App',
  description: '칵테일 레시피와 커뮤니티를 위한 앱',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <QueryProvider>
          <AppProvider>
            {children}
            <Toaster />
          </AppProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
