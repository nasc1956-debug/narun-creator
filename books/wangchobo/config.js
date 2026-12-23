/* ============================================================
   『왕초보를 위한 AI 에이전트 활용법』 전용 랜딩페이지 — 서점 링크 · 출시 알림 설정
   ------------------------------------------------------------
   ★ 판매가 승인되어 주소가 생기면, 아래 따옴표 안에 주소만
     넣고 저장(커밋·푸시)하면 해당 서점 카드의 버튼이
     「지금 구매하기 →」로 저절로 바뀝니다. (상태 표시도 '판매 중')
   ★ 주소를 비워 두면 지금처럼 '승인 대기 중 · 곧 열립니다'로
     표시됩니다. HTML은 고칠 필요 없습니다.
   ★ 수정 대상: 2026-12-19 기준 (books.json · 출판 심사 추적 notes.md)
   ============================================================ */
window.BOOK_LINKS = {
  upaper: "https://glassinkorea.upaper.kr/content/1234696",
  /* 크몽 — PDF 전자책 · A4 104면 · 11,000원 · 판매 중 (2026-12-23 승인 · 서비스 #954409) */
  kmong: "https://kmong.com/gig/954409",
  /* 교보문고 eBook(전자책) — 2026-12-22 판매 개시 · 9,900원 · ISBN 9791144469266.
     종이책 퍼플(ppl)과는 다른 카드입니다. ppl은 검수 대기 중이라 계속 비워 둡니다. */
  kyoboEbook: "https://ebook-product.kyobobook.co.kr/ebook/E000013987828",
  ppl: "",
  bookk: ""
};

/* 출시 알림을 받을 곳 (대기 중인 서점 카드의 '출시 알림 받기' 버튼과 하단 안내) */
window.BOOK_NOTIFY = {
  /* 카카오톡 독자 알림방(오픈채팅) — '나런 AI 크리에이터 연구소 알림방' */
  kakaoOpenChat: "https://open.kakao.com/o/gBLdl51i",

  /* 네이버 카페 — 보조 안내처 */
  naverCafe: "https://cafe.naver.com/narunaicreator",

  /* 이메일 출시 알림 신청(구글 폼). 이 책 전용 폼이 준비되면 응답자 링크를
     넣으면 카드·하단의 이메일 버튼이 저절로 나타납니다. 빈 값이면 숨김. */
  notifyEmailForm: ""
};

/* 예전 이름(다른 스크립트 호환용) */
window.BOOK_NOTIFY_URL = window.BOOK_NOTIFY.kakaoOpenChat;
window.BOOK_EMAIL_FORM_URL = window.BOOK_NOTIFY.notifyEmailForm;
