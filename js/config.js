/* ============================================================
   NA RUN AI 크리에이터 연구소 — 사이트 환경설정
   ------------------------------------------------------------
   이 파일 한 곳만 고치면 사이트 동작이 바뀝니다.
   비밀번호·API 키·개인정보는 절대 여기에 넣지 마세요.
   ============================================================ */

window.NARUN_CONFIG = {
  /* 사이트 기본 정보 ------------------------------------------------ */
  site: {
    name: "NA RUN AI 크리에이터 연구소",
    owner: "별빛길잡이 러너 나승천",
    // 배포 주소. 배포 후 tools/set_site_url.py 로 한 번에 바꿀 수 있습니다.
    url: "https://nasc1956-debug.github.io/narunai-creator/"
  },

  /* 네이버 카페 (모든 카페 버튼이 이 주소로 갑니다) ------------------ */
  cafeUrl: "https://cafe.naver.com/narunaicreator",

  /* 도서 목록 데이터 ------------------------------------------------ */
  booksData: "data/books.json",

  /* 문의 접수 설정 --------------------------------------------------
     mode 세 가지 중 하나를 고르세요.

     1) "pending"    — 아직 접수 시스템을 연결하지 않은 상태(지금 설정).
                       폼은 화면에 보이지만 '전송'되지 않습니다.
                       안내 문구와 함께 '메일로 보내기'·'내용 복사'만 동작합니다.

     2) "googleForm" — 승천 님의 구글 계정으로 만든 Google Form 주소를 넣습니다.
                       문의 영역이 '설문지 열기' 버튼 하나로 바뀝니다.
                       googleFormUrl: "https://docs.google.com/forms/d/e/....../viewform"

     3) "formAction" — Google Form 의 '사전 채우기' 링크에서 뽑은 entry 번호를
                       fields 에 적으면, 이 페이지의 폼이 Google Form 으로
                       직접 전송됩니다(새 창 없이 접수).
                       formAction: "https://docs.google.com/forms/d/e/....../formResponse"
                       fields: { name: "entry.1111111111", email: "entry.2222222222",
                                 subject: "entry.3333333333", message: "entry.4444444444" }
     ------------------------------------------------------------------ */
  contact: {
    mode: "pending",
    googleFormUrl: "",
    formAction: "",
    fields: {},
    email: "glassinkorea@daum.net",
    emailSubject: "[NA RUN AI 연구소] 홈페이지 문의",
    responseNote: "보통 2~3일 안에 답장드립니다.",
    privacyText:
      "문의 답변을 위해서만 이름·이메일·문의 내용을 사용하며, 답변이 끝난 뒤 1년이 지나면 파기합니다. 제3자에게 제공하지 않습니다."
  },

  /* 도서관 안내 문구에 쓰는 최종 확인일 ------------------------------ */
  booksCheckedAt: "2026-12-14"
};
