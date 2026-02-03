export function Footer() {
  return (
    <footer className="w-full border-t bg-background border-border mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <svg className="w-4 h-4 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 2h10v2H7V2zm0 18h10v2H7v-2zm2-16h6v16H9V4zm-2 8h2v2H7v-2zm10 0h2v2h-2v-2z"/>
                </svg>
              </div>
              <span className="text-white">Mixology Hub</span>
            </div>
            <p className="text-sm text-gray-400">
              칵테일을 사랑하는 모든 이들을 위한 플랫폼
            </p>
          </div>

          <div>
            <h4 className="text-white mb-3">서비스</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">AI 칵테일 상담</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">재료 관리</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">레시피 검색</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">커뮤니티</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-3">정보</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">개인정보 처리방침</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">고객센터</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">공지사항</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-gray-400">
            © 2026 Mixology Hub. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            음주는 성인이 된 후, 건전한 음주문화를 위해 절주합시다.
          </p>
        </div>
      </div>
    </footer>
  );
}
