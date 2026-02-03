# 🍹 OKAK Frontend

칵테일 레시피 및 커뮤니티 서비스의 프론트엔드 애플리케이션입니다.

## 📋 목차

- [기술 스택](#기술-스택)
- [시작하기](#시작하기)
- [프로젝트 구조](#프로젝트-구조)
- [주요 기능](#주요-기능)
- [개발 스크립트](#개발-스크립트)
- [코드 스타일](#코드-스타일)

## 🛠 기술 스택

### Core
- **Next.js 15** - React 프레임워크
- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성

### 상태 관리 & 데이터 페칭
- **TanStack Query** - 서버 상태 관리 및 데이터 페칭

### UI 라이브러리
- **Radix UI** - 접근성 있는 UI 컴포넌트
- **Material-UI** - UI 컴포넌트
- **Tailwind CSS** - 유틸리티 CSS 프레임워크
- **shadcn/ui** - 재사용 가능한 컴포넌트

### 기타
- **React Hook Form** - 폼 관리
- **date-fns** - 날짜 처리
- **Recharts** - 차트 라이브러리

## 🚀 시작하기

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn

### 설치

```bash
# 의존성 설치
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 프로덕션 빌드

```bash
# 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📁 프로젝트 구조

```
src/
├── app/                    # Next.js App Router 페이지
│   ├── (auth)/            # 인증 관련 페이지
│   │   ├── login/         # 로그인 페이지
│   │   └── signup/        # 회원가입 페이지
│   └── (main)/            # 메인 애플리케이션 페이지
│       ├── (home)/        # 홈 페이지
│       ├── chat/           # 채팅 페이지
│       ├── community/      # 커뮤니티 페이지
│       ├── ingredients/    # 재료 관리 페이지
│       ├── recipes/        # 레시피 페이지
│       ├── mypage/         # 마이페이지
│       └── settings/       # 설정 페이지
├── components/             # 재사용 가능한 컴포넌트
│   ├── ui/                # UI 컴포넌트 (shadcn/ui)
│   └── figma/             # Figma 관련 컴포넌트
├── lib/                    # 유틸리티 및 라이브러리
│   ├── api/               # API 클라이언트 및 훅
│   │   ├── hooks/         # React Query 훅
│   │   ├── client.ts      # API 클라이언트 설정
│   │   └── types.ts       # API 타입 정의
│   ├── context.tsx        # React Context
│   └── query-provider.tsx # TanStack Query Provider
└── views/                  # 페이지 뷰 컴포넌트
```

## ✨ 주요 기능

### 인증
- OAuth 로그인 (카카오, 구글)
- 회원가입 및 로그인
- JWT 기반 인증

### 레시피
- 칵테일 레시피 조회
- 레시피 상세 정보
- 레시피 검색 및 필터링

### 커뮤니티
- 게시글 작성 및 조회
- 게시글 상세 보기
- 커뮤니티 피드

### 재료 관리
- 재료 목록 조회
- AI 기반 재료 추천

### 채팅
- 실시간 채팅 기능

### 마이페이지
- 사용자 프로필 관리
- 설정 관리

## 📜 개발 스크립트

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# ESLint 실행
npm run lint

# Prettier 포맷팅
npm run format

# Prettier 포맷 검사
npm run format:check
```

## 🎨 코드 스타일

이 프로젝트는 ESLint와 Prettier를 사용하여 코드 스타일을 유지합니다.

### ESLint
- Next.js 기본 설정 사용
- Prettier와의 충돌 방지 설정

### Prettier
- 세미콜론 사용
- 더블 쿼트 사용
- 탭 너비: 2칸
- 줄 길이: 80자

코드 포맷팅은 커밋 전에 실행하는 것을 권장합니다:

```bash
npm run format
```

## 📚 API 문서

API 관련 상세 문서는 [docs/api.md](./docs/api.md)를 참고하세요.

## 📝 라이선스

이 프로젝트는 비공개 프로젝트입니다.
