# 5min more

"5분만 더…" — 매일 집 안에 머물지, 밖에 나가 일할지 고르는 귀여운 픽셀아트 인생 시뮬레이션 게임 (한국어).

- **바로 하기 (정식 주소):** https://aiclaudehiggsfield3-dot.github.io/5min-more/ (휴대폰은 가로로)
  - 저장은 브라우저에 남고 주소마다 따로예요. 이 주소로만 들어오면 이어하기가 됩니다.
  - 아이폰은 Safari 공유 → "홈 화면에 추가"를 하면 앱처럼 꽉 찬 화면으로 할 수 있어요.
- 게임 파일: `5min_more.html` (= `index.html`) — 파일 하나로 실행됩니다.
- 소스: `5min_more_src/` — 빌드 방법과 전체 현황은 [`5min_more_개발현황.md`](5min_more_개발현황.md) 참고

```bash
cd 5min_more_src
node patch.js && node skin.js && node skin2.js && node skin3.js && node build.js "../5min_more.html"
```

글꼴: 다젤DS15 (dazelDS15)
