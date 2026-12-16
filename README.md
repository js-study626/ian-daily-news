# 이안이의 하루한장 신문 (Next.js + Vercel 웹 앱)

8세 이안이가 **혼자 읽고, 생각 넓히기와 문해력 놀이까지 한 번에 즐기는 A4 세로 2쪽 인쇄용 어린이 신문** 웹 앱입니다.

## 주요 기능
- **정통 어린이 신문 디자인**: 머스터드 옐로우 배너, 굵은 리본형 헤드라인, 본문 핵심 단어 볼드 강조, 영문 약자 한글 발음 병기(`NORAD(노라드)`, `NASA(나사)` 등)
- **A4 세로 2쪽 완벽 인쇄**: 브라우저에서 **A4 2쪽 인쇄 / PDF 저장** 버튼 클릭 시 상단 메뉴가 자동 숨김 처리되고 정확히 앞면 1쪽 + 뒷면 1쪽으로 출력
- **전 영역 요일별 AI 기사 생성**: 정치·사회·경제·과학·생물·세계·문화·어휘 + 시즌 특집(크리스마스 등) 자동 반영 (`@google/genai` + Google Search 그라운딩)
- **자립 독서 & 놀이형 활동지**: '부모님과 함께 읽기' 문구 배제, 친구 의견 비교 + OX 게임 + 숨은 단어 찾기(Word Search) / 스도쿠 / 가로세로 낱말 퀴즈
- **매일 저녁 9시 자동 발행 준비**: `vercel.json`에 매일 21:00 KST(`0 12 * * *` UTC) Vercel Cron 설정 포함

## 1. 로컬에서 먼저 실행하기
```bash
npm install
cp .env.example .env.local
# .env.local 파일에 GEMINI_API_KEY 입력
npm run dev
```
브라우저에서 `http://localhost:3000`을 열면 기본 내장된 **12월 25일 크리스마스 특집(NORAD 산타 추적 작전)** 신문을 바로 확인하고 인쇄할 수 있습니다.

## 2. GitHub에 올리기
```bash
git init
git add .
git commit -m "Initial commit: 이안이의 하루한장 신문 웹 앱"
git branch -M main
git remote add origin https://github.com/<본인_깃허브_아이디>/ian-daily-news.git
git push -u origin main
```

## 3. Vercel로 배포하기
1. [Vercel](https://vercel.com)에 로그인 후 **Add New Project** 클릭
2. 방금 올린 GitHub 저장소(`ian-daily-news`) 선택
3. **Environment Variables**에 아래 항목 추가:
   - `GEMINI_API_KEY`: Google AI Studio API 키
   - `CRON_SECRET`: 임의의 긴 비밀번호 문자열
4. **Deploy** 클릭하면 배포 완료! (매일 저녁 9시 KST에 `/api/cron/daily` 크론이 자동 호출됩니다.)
