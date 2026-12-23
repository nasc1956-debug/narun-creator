/* ============================================================
   『내 책 한 권 내는 법』 랜딩페이지 — 서점 링크 · 출시 알림 설정
   ------------------------------------------------------------
   ★ 판매가 승인되어 주소가 생기면, 아래 따옴표 안에 주소만
     넣고 저장(커밋·푸시)하면 해당 서점 카드의 버튼이
     「지금 구매하기 →」로 저절로 바뀝니다. (상태 표시도 '판매 중')
   ★ 주소를 비워 두면 지금처럼 '승인 대기 중 · 곧 열립니다'로
     표시됩니다. HTML은 고칠 필요 없습니다.
   ★ ISBN 9791144468467 승인 완료(2026-12-21) · 제휴 4사(예스24·알라딘·교보문고·리디북스) "요청 대기중"(2026-12-22 확인).
     교보문고 판매가 열리면 아래 ppl에 교보eBook/퍼플 상품 주소를 넣습니다.
   ============================================================ */
window.NAECHAEK_LINKS = {
  /* 유페이퍼 — 전자책(EPUB) · 11,900원 · 판매 중 (2026-12-19 확인) */
  upaper: "https://glassinkorea.upaper.kr/content/1236543",

  /* 크몽 — PDF 전자책 · A4 128면 · 13,000원 · 판매 중 (2026-12-23 승인 · 서비스 #945700) */
  kmong: "https://kmong.com/gig/945700",

  /* 교보문고 퍼플 — 종이책 · 16,000원 · 검수 대기 중 (상품코드 1400001355311)
     승인 후 교보문고 상품 페이지 주소를 넣습니다. */
  ppl: "",

  /* 부크크 — 종이책 · 순차 등록 대기
     등록 후 부크크 도서 페이지 주소를 넣습니다. */
  bookk: ""
};

/* 출시 알림을 받을 곳 (대기 중인 서점 카드의 '출시 알림 받기' 버튼과 하단 알림 배너) */
window.NAECHAEK_NOTIFY = {
  /* 카카오톡 독자 알림방(오픈채팅) — 2026-12-19 나승천 님 개설. '출시 알림 받기' 주요 버튼 */
  kakaoOpenChat: "https://open.kakao.com/o/gBLdl51i",

  /* 네이버 카페 — 보조 안내처 */
  naverCafe: "https://cafe.naver.com/narunaicreator",

  /* 이메일 출시 알림 신청(구글 폼) — 2026-12-19 개설·공개.
     제목: NA RUN AI · 『내 책 한 권 내는 법』 출시 알림 신청
     formId: 1OA7BHpqvuliJWNKmYfN-J4h1DHPuUnTIK5TPcuTrM_Q
     응답자 링크를 바꿀 때는 아래 값만 고치면 카드·하단 배너의
     「이메일 출시 알림 신청 →」 버튼이 저절로 따라갑니다.
     빈 문자열로 두면 버튼이 숨겨집니다. */
  notifyEmailForm: "https://docs.google.com/forms/d/e/1FAIpQLSeqQ8-i34dunw0sHlcTsMuSKJtkTeAgwnlDx1IFhpRbfDowwQ/viewform"
};

/* 예전 이름(다른 스크립트 호환용) — 카톡 독자 알림방을 가리킵니다. */
window.NAECHAEK_NOTIFY_URL = window.NAECHAEK_NOTIFY.kakaoOpenChat;
window.NAECHAEK_EMAIL_FORM_URL = window.NAECHAEK_NOTIFY.notifyEmailForm;
