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
    owner: "별빛길잡이 나승천",
    // 배포 주소. 배포 후 tools/set_site_url.py 로 한 번에 바꿀 수 있습니다.
    url: "https://nasc1956-debug.github.io/narun-creator/"
  },

  /* 네이버 카페 (모든 카페 버튼이 이 주소로 갑니다) ------------------ */
  cafeUrl: "https://cafe.naver.com/narunaicreator",

  /* 운영자 네이버 블로그 (모든 블로그 링크가 이 주소로 갑니다) ---------
     2026-12-14에 확인한 실제 블로그 제목: 「부산 북구 별빛 길잡이」 */
  blogName: "부산 북구 별빛 길잡이",
  blogUrl: "https://blog.naver.com/start2024-",

  /* 유페이퍼 작가 서점 (전체 도서 보기) ------------------------------
     data-upaper-store 표시가 붙은 모든 링크가 이 주소로 바뀝니다.
     작가 서점 주소가 바뀌면 이 한 줄만 고치면 됩니다. */
  upaperUrl: "https://glassinkorea.upaper.kr/",

  /* 도서 목록 데이터 ------------------------------------------------ */
  booksData: "data/books.json",

  /* 문의 접수 설정 --------------------------------------------------
     mode 네 가지 중 하나를 고르세요.

     1) "pending"     — 접수 시스템을 연결하지 않은 상태.
                        폼은 보이지만 전송되지 않으며, '메일로 보내기'와
                        '문의 내용 복사'만 동작합니다.

     2) "formSubmit"  — 무료 메일 전달 서비스(FormSubmit)를 거쳐 운영자
                        이메일로 실제 접수됩니다. formAction 에 주소를 넣습니다.
                        처음 한 번은 FormSubmit 이 보내는 '활성화 메일'의
                        링크를 눌러야 접수가 시작됩니다(운영매뉴얼 참고).
                        formAction: "https://formsubmit.co/이메일주소"
                        (활성화 뒤에는 https://formsubmit.co/해시값 으로 바꾸면
                         주소가 홈페이지 소스에 드러나지 않습니다.)

     3) "googleForm"  — 구글 계정으로 만든 Google Form 주소를 넣습니다.
                        문의 영역이 '설문지 열기' 버튼 하나로 바뀝니다.
                        googleFormUrl: "https://docs.google.com/forms/d/e/....../viewform"

     4) "formAction"  — Google Form 의 '사전 채우기' 링크에서 뽑은 entry 번호를
                        fields 에 적으면, 이 페이지의 폼이 Google Form 으로
                        직접 전송됩니다.
                        formAction: "https://docs.google.com/forms/d/e/....../formResponse"
                        fields: { name: "entry.1111111111", email: "entry.2222222222",
                                  subject: "entry.3333333333", message: "entry.4444444444" }
     ------------------------------------------------------------------ */
  contact: {
    /* 2026-12-19: 문의 폼을 nasc1956@gmail.com 계정의 2026-12-17 설문지
       「Na-Run AI 크리에이터 연구소」로 통일했습니다.
       (formId: 1bwL0cOI1D43D9ClwydRS8HstiuSXX_3hzCVM_8tfmoo — 앞으로 모든 폼·문의는 nasc1956@gmail.com 계정 하나로 통일)
       문의 영역이 ‘문의 설문지 열기’ 버튼으로 바뀌고, 응답은 같은 계정의 구글 드라이브(설문지 응답 시트)에 쌓입니다.
       설문지를 새로 만들어 주소가 바뀌면 아래 googleFormUrl 한 줄만 고치면 됩니다. */
    mode: "googleForm",
    formAction: "https://formsubmit.co/10407191c04cce17d69d28bbc1d1e156",
    googleFormUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSe4lUDU0k5g4uM4-O88-L2Ix6E1d1zN85hxQAQB95-n0sBOjQ/viewform",
    fields: {},
    email: "glassinkorea@daum.net",
    emailSubject: "[NA RUN AI 연구소] 홈페이지 문의",
    responseNote: "보통 2~3일 안에 답장드립니다.",
    privacyText:
      "문의 답변을 위해서만 이름·전화번호·이메일·문의 내용을 사용하며, 문의가 끝난 뒤 1년이 지나면 파기합니다. 제3자에게 제공하지 않습니다."
  },

  /* 도서관 안내 문구에 쓰는 최종 확인일 ------------------------------ */
  booksCheckedAt: "2026-12-14"
};
