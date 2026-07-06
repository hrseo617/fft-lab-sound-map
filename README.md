# FFT Lab Sound Map

실험실 중앙 스피커 음향 실험용 Vercel + Supabase 웹앱입니다.

## 화면
- `/student` : 학생 입력 화면
- `/teacher` : 교사용 실시간 대시보드
- `/` : 안내 및 이동

## 실행
```bash
npm install
npm run dev
```

## 환경변수
`.env.example`을 참고하여 `.env.local`을 만들고, Vercel Project Settings > Environment Variables에도 같은 값을 넣습니다.

## Supabase 설정
1. Supabase SQL Editor에서 `supabase/schema.sql` 실행
2. Storage에서 `fft-images` 버킷 생성
3. 버킷을 public으로 설정
