# ongs1.co.kr — 오늘공수 홈페이지 (2026-12-31 디자인 v4)

공수달력(앱) + 출퇴근 기록(회사용) 소개 · 도입 문의. 정적 파일만 있고 빌드가 없다. main 에 push 하면 GitHub Pages 가 바로 올린다.

## 폴더
  index.html                홈페이지
  manage/index.html         앱에서 회사 관리하기 안내(회사용 웹이 열리면 로그인으로 바꿀 자리)
  i/index.html              친구 초대(/i/?c=코드) — 앱이 만든 링크가 여기로 온다. 지우지 않는다
  ad/coupang-300x250.html   앱 광고 자리. 지우지 않는다
  app-ads.txt               AdMob 확인용. 지우지 않는다
  CNAME                     www.ongs1.co.kr
  assets/home/              홈페이지 그림 · 글꼴 · home.css · home.js
  assets/og-home.png        카톡 · 검색 미리보기
  assets/og-invite-2.png · logo-white.png   친구 초대 페이지용(새 로고)
  그 밖의 assets/*          옛 페이지 · 이미 퍼진 링크의 미리보기가 쓴다. 지우지 않는다

## 고칠 값 — assets/home/home.js 맨 위 CONFIG
  스토어 주소 두 개 · 구글 애널리틱스 ID · 문의를 넣는 서버 주소와 공개용 키

## 도입 문의
  앱의 도입 문의와 같은 표(inquiries)에 들어가고 같은 디스코드 알림이 온다. 본문에 '보낸 곳: 홈페이지'가 붙는다.
  적은 이름 · 연락처 · 이메일 · 내용은 애널리틱스에 보내지 않는다.

## 링크
  /?from=insta · /?from=kakao   유입 구분
  /?go=1                        휴대폰이면 바로 스토어로
  휴대폰에서 2초 뒤 스토어로 넘기던 자동 이동은 없앴다(첫 화면에 [앱 설치하기]가 있다).

## 글자를 고칠 때
  assets/home/pretendard-home.woff2 에는 지금 쓰는 글자만 있다. 없는 글자는 CDN 프리텐다드로 보인다(깨지지 않음).
