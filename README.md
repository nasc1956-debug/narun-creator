# NA RUN AI 크리에이터 연구소 — 홈페이지 소스

별빛길잡이 러너 나승천의 공식 홈페이지(정적 사이트)입니다.
GitHub Pages 등 무료 정적 호스팅에 그대로 올릴 수 있습니다.

## 폴더 구조

```
index.html          메인 페이지(한 장으로 된 랜딩 페이지)
404.html            없는 주소로 들어왔을 때 보이는 페이지
css/style.css       디자인(색·여백·반응형)
js/config.js        ★ 설정 파일 — 카페·블로그 주소, 문의 접수 방식
js/main.js          도서 목록 표시·메뉴·문의 동작
data/books.json     ★ 도서 목록 데이터(책 추가·수정은 여기서)
images/             표지·배너·공유 이미지
favicon.svg         브라우저 탭 아이콘
robots.txt          검색 로봇 안내
sitemap.xml         검색엔진용 주소 목록
tools/set_site_url.py  배포 주소를 한 번에 바꾸는 도우미
.nojekyll           GitHub Pages 가 파일을 그대로 올리도록 하는 표시
```

## 1) 내 컴퓨터에서 미리 보기

```bash
cd narunai-site
python3 -m http.server 8000
```

브라우저에서 <http://localhost:8000> 을 엽니다.
(도서 목록은 `data/books.json` 을 읽어 오므로, 파일을 더블클릭해 여는 방식에서는 보이지 않습니다.)

## 2) 배포 (GitHub Pages)

1. **배포 직후 한 번**: 실제 주소로 바꿉니다.

   ```bash
   python3 tools/set_site_url.py https://내아이디.github.io/저장소이름/
   ```

2. GitHub 저장소에 이 폴더의 파일을 모두 올립니다.
3. 저장소 → **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save.
4. 1~2분 뒤 `https://내아이디.github.io/저장소이름/` 이 열립니다.

## 3) 카페·블로그 주소

`js/config.js` 의 `cafeUrl`(네이버 카페 `narunaicreator`)과
`blogName`·`blogUrl`(네이버 블로그 「부산 북구 별빛 길잡이」, `https://blog.naver.com/start2024-`)
한 곳만 고치면 사이트의 모든 카페·블로그 링크가 함께 바뀝니다.
블로그 링크는 첫 화면(히어로) 버튼, 연구소 소개(프로필 카드·본문), 네이버 카페 섹션, 푸터, 404 페이지에 있습니다.
히어로의 「네이버 블로그 바로가기」 버튼은 `data-blog-link` 표시를 달아 두어 위 `blogUrl`을 따릅니다.

유페이퍼 작가 서점 전체 주소는 `upaperUrl`(`https://glassinkorea.upaper.kr/`) 한 곳에서 관리합니다.
`data-upaper-store` 표시가 붙은 링크(출판 도서관 안내, 프로필 카드, 푸터)가 모두 이 주소로 바뀝니다.
404 페이지는 자바스크립트를 쓰지 않아 주소를 직접 적어 두었으니, 주소가 바뀌면 그 파일도 함께 고쳐 주세요.

## 4) 책 추가·수정

`data/books.json` 의 `books` 배열에 항목을 하나 더 넣으면 카드가 자동으로 생깁니다.
표지 이미지는 `images/` 에 넣고 `cover` 경로를 적습니다.

## 5) 문의 접수 연결

`js/config.js` 의 `contact` 부분만 고치면 됩니다.
지금은 `mode: "googleForm"` — 구글 설문지로 접수되는 상태입니다(문의 영역이 ‘문의 설문지 열기’ 버튼 하나로 바뀝니다).
설문지를 새로 만들었다면 `googleFormUrl` 한 줄만 새 주소로 바꿔 주세요.
자세한 절차는 `NA_RUN_AI_홈페이지_운영매뉴얼.md` 의 「문의 폼 연결」을 보세요.

## 6) 대표 영상 · QR 코드

첫 화면의 「대표 영상」 영역에 유튜브 영상 2편을 소개하고, 각 카드에 바로가기 버튼과 QR 코드를 붙였습니다.

- 영상 주소·제목·해설: `index.html` 의 `id="videos"` 영역을 직접 고칩니다.
- 영상 미리보기 사진: `images/video-nakdonggang.jpg`, `images/video-etiquette.jpg`
- QR 코드 그림: `images/video-qr-nakdonggang.png`, `images/video-qr-etiquette.png`
  (QR은 `https://www.youtube.com/watch?v=영상주소` 를 그대로 담았습니다. 영상을 바꾸면 QR도 새로 만들어야 합니다.)

영상을 더 올리면 `video-card` 를 한 벌 더 복사해 제목·해설·주소·QR만 바꾸면 됩니다.

## 7) 지켜야 할 것

- 비밀번호·API 키·주민번호 같은 개인정보를 이 폴더에 넣지 마세요. (모두 공개됩니다)
- 확인되지 않은 ISBN·출간일·가격·구매 링크를 적지 마세요.
- 책 값이나 판매 상태가 바뀌면 `books.json` 만 고치면 됩니다.
