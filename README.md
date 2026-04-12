# 🚀 PromptShare - 프롬프트 엔지니어링 커뮤니티

프롬프트 엔지니어링 커뮤니티를 위한 '프롬프트 공유 게시판' 웹 애플리케이션입니다. 사용자들은 자신만의 창의적인 프롬프트를 공유하고, 다른 이들의 프롬프트를 탐색하며 영감을 얻을 수 있습니다.

## ✨ 주요 기능

- **프롬프트 공유:** 제목, 설명, 본문(Markdown 지원), 카테고리를 포함한 프롬프트 등록.
- **피드 레이아웃:** 등록된 프롬프트를 한눈에 볼 수 있는 깔끔한 카드형 디자인.
- **상세 페이지:** 개별 프롬프트의 전체 내용을 확인하고 Markdown 형식으로 렌더링된 본문 열람.
- **원클릭 복사:** 프롬프트 본문을 간편하게 복사할 수 있는 버튼 제공.
- **반응형 디자인:** 모바일과 데스크탑에서 모두 최적화된 UI/UX.

## 🛠 기술 스택

- **Framework:** [Next.js 15+](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Database:** [Supabase](https://supabase.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Markdown:** [react-markdown](https://github.com/remarkjs/react-markdown) & [@tailwindcss/typography](https://github.com/tailwindlabs/tailwindcss-typography)

## 📋 시작하기

### 1. 환경 변수 설정
`.env.local` 파일을 생성하고 Supabase 프로젝트 정보를 입력하세요:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. 데이터베이스 설정
`schema.sql` 파일에 포함된 SQL 쿼리를 Supabase SQL Editor에서 실행하여 `prompts` 테이블을 생성하세요.

### 3. 패키지 설치 및 실행

```bash
npm install
npm run dev
```

## 📄 라이선스
MIT License
