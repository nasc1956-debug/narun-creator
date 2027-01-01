#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""NA RUN AI 뉴스레터 아카이브 페이지 생성기.

    data/newsletters.json  →  newsletter/index.html

새 호수를 더할 때는 data/newsletters.json 의 "issues" 배열 맨 앞(최신)에
항목을 하나 추가하고 이 스크립트를 다시 실행합니다.

    python3 tools/build_newsletter.py

외부 패키지 없이 파이썬 3 표준 라이브러리만 씁니다.
"""
import html
import json
import os
import sys
import datetime
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data", "newsletters.json")
OUT = os.path.join(ROOT, "newsletter", "index.html")

SITE = "https://nasc1956-debug.github.io/narun-creator/"
ARCHIVE = SITE + "newsletter/"
CORE = "https://nasc1956-debug.github.io/narun-creator/#organization"
PERSON = "https://nasc1956-debug.github.io/narun-creator/#person"
OG_IMAGE = SITE + "images/og-image.jpg"
KAKAO = "https://open.kakao.com/o/gBLdl51i"
BLOG = "https://blog.naver.com/start2024-"
CAFE = "https://cafe.naver.com/narunaicreator"
UPAPER = "https://glassinkorea.upaper.kr/"
CSS_VER = "20261229a"
NWSLETTER_CSS_VER = "20261229a"
DOW_SHORT = ["월", "화", "수", "목", "금", "토", "일"]


def e(s):
    """HTML 이스케이프 (텍스트 노드·속성 모두)."""
    return html.escape(str(s), quote=True)


def short_date(iso):
    d = datetime.date.fromisoformat(iso)
    return f"{d.year}.{d.month:02d}.{d.day:02d} ({DOW_SHORT[d.weekday()]})"


def long_date(iso):
    d = datetime.date.fromisoformat(iso)
    return f"{d.year}년 {d.month}월 {d.day}일"


def host_of(url):
    return urllib.parse.urlparse(url).netloc


def source_label(src):
    """출처 링크에 보일 이름: 언론사 이름(있으면) 아니면 도메인."""
    if src.get("outlet"):
        lab = src["outlet"]
        if src.get("date"):
            lab += f" ({src['date']})"
        return lab
    return host_of(src["url"])


def render_sources(sources):
    if not sources:
        return ""
    links = "".join(
        '<a class="nl-source-link" href="{url}" target="_blank" rel="noopener">{label}'
        '<span class="cta-arrow" aria-hidden="true">↗</span>'
        '<span class="sr-only"> (새 창)</span></a>'.format(url=e(s["url"]), label=e(source_label(s)))
        for s in sources
    )
    return (
        '<div class="nl-sources"><span class="nl-sources-label">출처</span>'
        '{links}</div>'.format(links=links)
    )


def render_item(item, num):
    paras = "".join('<p class="nl-item-body">{}</p>'.format(e(p)) for p in item.get("paragraphs", []))
    meaning = ""
    if item.get("meaning"):
        meaning = (
            '<div class="nl-meaning">'
            '<p class="nl-meaning-label">{label}</p>'
            '<p class="nl-meaning-text">{text}</p>'
            '</div>'
        ).format(label=e(item.get("meaningLabel") or "우리 일상에 미치는 의미"), text=e(item["meaning"]))
    return (
        '<li class="nl-item">'
        '<h4 class="nl-item-title"><span class="nl-item-num" aria-hidden="true">{num}</span>'
        '<span>{title}</span></h4>'
        '{paras}{meaning}{sources}'
        '</li>'
    ).format(num=num, title=e(item["title"]), paras=paras, meaning=meaning,
             sources=render_sources(item.get("sources", [])))


def render_group(group, issue_id):
    items = "".join(render_item(it, i) for i, it in enumerate(group["items"], 1))
    cls = "nl-group is-overseas" if group["label"].startswith("해외") else "nl-group is-domestic"
    return (
        '<section class="{cls}" aria-label="{label}">'
        '<h3 class="nl-group-title">{label}</h3>'
        '<ol class="nl-items">{items}</ol>'
        '</section>'
    ).format(cls=cls, label=e(group["label"]), items=items)


def render_issue(issue):
    iid = e(issue["id"])
    intro = ""
    if issue.get("intro"):
        intro = '<div class="nl-intro">{}</div>'.format(
            "".join("<p>{}</p>".format(e(p)) for p in issue["intro"])
        )
    groups = "".join(render_group(g, issue["id"]) for g in issue["groups"])
    editor = "".join("<p>{}</p>".format(e(p)) for p in issue.get("editorNote", []))
    editor_block = ""
    if editor:
        editor_block = (
            '<section class="nl-editor" aria-label="{label}">'
            '<h3 class="nl-editor-title">{label}</h3>{body}</section>'
        ).format(label=e(issue.get("editorLabel") or "70대 시니어 AI 작가의 한마디"), body=editor)
    tags = "".join('<li>#{}</li>'.format(e(t)) for t in issue.get("tags", []))
    tags_block = '<ul class="nl-tags" aria-label="해시태그">{}</ul>'.format(tags) if tags else ""
    permalink = "{archive}#{id}".format(archive=ARCHIVE, id=iid)
    return """
    <!-- ===== {label} · {date} ===== -->
    <article class="nl-issue" id="{id}" aria-labelledby="{id}-title">
      <header class="nl-issue-head">
        <div class="nl-issue-top">
          <p class="nl-issue-badge"><span class="nl-issue-badge-no">NO.</span>{no3}</p>
          <p class="nl-issue-date"><time datetime="{date}">{dateLabel}</time> · {label}</p>
        </div>
        <h2 class="nl-issue-title" id="{id}-title">{title}</h2>
        <p class="nl-issue-sub">{subtitle}</p>
        <div class="nl-summary">
          <p class="nl-summary-label">{summaryLabel}</p>
          <p class="nl-summary-text">{summary}</p>
        </div>
      </header>
      <div class="nl-issue-body">
        {intro}
        <div class="nl-groups">{groups}</div>
        {editor}
        {tags}
        <footer class="nl-issue-foot">
          <a class="nl-foot-link nl-foot-perma" href="#{id}">공유 주소 — {permalink}</a>
          <a class="nl-foot-link" href="#top">맨 위로 <span aria-hidden="true">↑</span></a>
        </footer>
      </div>
    </article>""".format(
        label=e(issue["label"]), date=e(issue["date"]), dateLabel=e(issue["dateLabel"]),
        id=iid, no3="{0:03d}".format(issue["no"]), title=e(issue["title"]), subtitle=e(issue["subtitle"]),
        summaryLabel=e(issue["summaryLabel"]), summary=e(issue["summary"]),
        intro=intro, groups=groups, editor=editor_block, tags=tags_block, permalink=e(permalink),
    )


def render_toc_item(issue):
    return (
        '<li><a href="#{id}">'
        '<span class="nl-toc-no">{label}</span>'
        '<span class="nl-toc-date">{sd}</span>'
        '<span class="nl-toc-t">{title}</span>'
        '</a></li>'
    ).format(id=e(issue["id"]), label=e(issue["label"]), sd=e(short_date(issue["date"])), title=e(issue["title"]))


def jsonld(data):
    issues = data["issues"]
    latest = issues[0]
    oldest = issues[-1]
    item_list = {
        "@type": "ItemList",
        "name": "NA RUN AI 뉴스레터 제001호~제{0:03d}호".format(latest["no"]),
        "numberOfItems": len(issues),
        "itemListOrder": "https://schema.org/ItemListOrderDescending",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": i,
                "item": {
                    "@type": "PublicationIssue",
                    "issueNumber": it["no"],
                    "name": "AI 뉴스레터 {label} — {title}".format(label=it["label"], title=it["title"]),
                    "headline": it["title"],
                    "description": it["summary"],
                    "datePublished": it["date"],
                    "url": ARCHIVE + "#" + it["id"],
                    "inLanguage": "ko-KR",
                    "isPartOf": {"@type": "Periodical", "name": "NA RUN AI 뉴스레터", "url": ARCHIVE},
                },
            }
            for i, it in enumerate(issues, 1)
        ],
    }
    page = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": ARCHIVE + "#collection",
        "url": ARCHIVE,
        "name": "NA RUN AI 뉴스레터 아카이브 (제{0:03d}호~제{1:03d}호)".format(oldest["no"], latest["no"]),
        "description": data["description"],
        "inLanguage": "ko-KR",
        "dateModified": data["updated"],
        "isPartOf": {"@type": "WebSite", "name": "NA RUN AI 크리에이터 연구소", "url": SITE},
        "publisher": {"@id": CORE},
        "author": {"@id": PERSON},
        "breadcrumb": {"@id": ARCHIVE + "#breadcrumb"},
        "mainEntity": item_list,
    }
    crumbs = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": ARCHIVE + "#breadcrumb",
        "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "NA RUN AI 크리에이터 연구소", "item": SITE},
            {"@type": "ListItem", "position": 2, "name": "AI 뉴스레터", "item": ARCHIVE},
        ],
    }
    out = ""
    for obj in (page, crumbs):
        txt = json.dumps(obj, ensure_ascii=False, indent=2).replace("</", "<\\/")
        out += '<script type="application/ld+json">\n' + txt + "\n</script>\n"
    return out


def render(data):
    issues = data["issues"]  # 최신 호가 앞
    latest = issues[0]
    oldest = issues[-1]
    count = len(issues)
    latest_id = e(latest["id"])

    title_seo = "AI 뉴스레터 아카이브 — 매일 아침 국내·해외 AI 소식 | NA RUN AI 크리에이터 연구소"
    desc_seo = (
        "70대 시니어 AI 작가 별빛길잡이 나승천의 NA RUN AI 뉴스레터 아카이브. "
        "제001호(2026년 12월 26일 창간호)부터 제{last:03d}호({lastdate})까지 매일 아침 국내·해외 AI 핵심 소식 4가지와 "
        "시니어 한 줄 시사점을 한곳에서 읽어 보세요.".format(last=latest["no"], lastdate=long_date(latest["date"]))
    )
    og_title = "NA RUN AI 뉴스레터 아카이브 — 매일 아침 국내·해외 AI 소식 (제{0:03d}호~제{1:03d}호)".format(oldest["no"], latest["no"])

    toc = "".join(render_toc_item(it) for it in issues)
    articles = "".join(render_issue(it) for it in issues)
    ld = jsonld(data)

    facts = (
        '<li><span>발행</span>매일 아침 8시</li>'
        '<li><span>수록</span>제{old:03d}호 ~ 제{new:03d}호 · 모두 {n}호</li>'
        '<li><span>기간</span>{d1} ~ {d2}</li>'
    ).format(old=oldest["no"], new=latest["no"], n=count,
             d1=long_date(oldest["date"]), d2=long_date(latest["date"]))

    return """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title_seo}</title>
<meta name="description" content="{desc_seo}">
<meta name="author" content="별빛길잡이 나승천">
<meta name="keywords" content="AI 뉴스레터, NA RUN AI 뉴스레터, 별빛길잡이 나승천, 나승천, 매일 아침 AI 소식, 국내 해외 AI 뉴스, 시니어 AI, 모두의 AI, AI 에이전트, AI기본법, NA RUN AI 크리에이터 연구소">
<meta name="theme-color" content="#142440">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="geo.region" content="KR-26">
<meta name="geo.placename" content="부산광역시 북구">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../favicon.svg">

<link rel="canonical" href="{archive}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NA RUN AI 크리에이터 연구소">
<meta property="og:locale" content="ko_KR">
<meta property="og:url" content="{archive}">
<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{desc_seo}">
<meta property="og:image" content="{og_image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="NA RUN AI 크리에이터 연구소 — AI 뉴스레터 아카이브">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{og_title}">
<meta name="twitter:description" content="{desc_seo}">
<meta name="twitter:image" content="{og_image}">

<link rel="stylesheet" href="../css/style.css?v={css_ver}">
<link rel="stylesheet" href="newsletter.css?v={nl_css_ver}">
<script src="../js/config.js?v=20261219b" defer></script>
<script src="../js/main.js?v=20261219d" defer></script>

{ld}</head>
<body>
<a class="skip-link" href="#main">본문으로 바로 가기</a>

<header class="site-header" id="top">
  <div class="header-inner">
    <a class="brand" href="../" aria-label="NA RUN AI 크리에이터 연구소, 공식 홈페이지로">
      <svg class="brand-mark" viewBox="0 0 48 48" role="img" aria-hidden="true" focusable="false">
        <path d="M24 3.5 28.4 16.1 41.8 16.3 31.2 24.3 34.9 37.1 24 29.4 13.1 37.1 16.8 24.3 6.2 16.3 19.6 16.1Z" fill="#D5B575"/>
        <path d="M9 34.5h30v3.2H9zM12 38.8h24v2.6H12z" fill="#F5F1E8" opacity=".85"/>
      </svg>
      <span class="brand-text">
        <strong>NA RUN AI</strong>
        <span>크리에이터 연구소</span>
      </span>
    </a>

    <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="primaryNav" aria-label="메뉴 열기">
      <span class="nav-toggle-bar" aria-hidden="true"></span>
      <span class="nav-toggle-bar" aria-hidden="true"></span>
      <span class="nav-toggle-bar" aria-hidden="true"></span>
    </button>

    <nav class="primary-nav" id="primaryNav" aria-label="주요 메뉴">
      <ul>
        <li><a href="../#about">연구소 소개</a></li>
        <li><a href="../#essay">에세이 시리즈</a></li>
        <li><a href="./" aria-current="page">AI 뉴스레터</a></li>
        <li><a href="../#picture">그림동화</a></li>
        <li><a href="../#books">출판 도서관</a></li>
        <li><a href="../#studio">AI 스튜디오</a></li>
        <li><a href="../#web">제작 의뢰</a></li>
        <li><a href="../#videos">대표 영상</a></li>
        <li><a href="../#education">교육·사회활동</a></li>
        <li><a href="../#cafe">네이버 카페</a></li>
        <li><a href="../#contact">문의</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="main">

  <!-- ===== 아카이브 머리말 ===== -->
  <section class="nl-hero" aria-labelledby="nlTitle">
    <div class="container">
      <p class="eyebrow">NA RUN AI NEWSLETTER · 매일 아침 8시</p>
      <h1 id="nlTitle">NA RUN AI 뉴스레터</h1>
      <p class="nl-hero-lead">
        70대 시니어 AI 작가 <strong>별빛길잡이 나승천</strong>이 매일 아침 전 세계와 국내에서 쏟아지는
        AI 핵심 소식을 딱 4가지로 골라, 어렵지 않은 말로 정리해 드립니다.
        창간호부터 최신호까지 이곳에서 한 번에 읽어 보세요.
      </p>
      <ul class="nl-hero-facts" aria-label="발행 안내">
        {facts}
      </ul>
      <div class="nl-hero-actions">
        <a class="btn btn-gold" href="#{latest_id}">최신호 {latest_label} 바로 읽기<span class="cta-arrow" aria-hidden="true">↓</span></a>
        <a class="btn btn-ghost" href="../">← 공식 홈페이지로 돌아가기</a>
        <a class="btn btn-ghost" href="{kakao}" target="_blank" rel="noopener">카카오톡 독자 알림방<span class="cta-arrow" aria-hidden="true">↗</span><span class="sr-only"> (새 창)</span></a>
        <a class="btn btn-ghost" href="{blog}" target="_blank" rel="noopener">네이버 블로그<span class="cta-arrow" aria-hidden="true">↗</span><span class="sr-only"> (새 창)</span></a>
      </div>
    </div>
  </section>

  <!-- ===== 호수 바로가기 ===== -->
  <nav class="nl-toc" aria-label="호수별 바로가기">
    <div class="container">
      <p class="nl-toc-title">호수별 바로가기 — 최신호가 맨 위에 있습니다</p>
      <ol class="nl-toc-list">{toc}</ol>
    </div>
  </nav>

  <!-- ===== 지면 ===== -->
  <div class="nl-issues container">{articles}
  </div>

  <!-- ===== 구독 안내 ===== -->
  <section class="nl-subscribe" aria-labelledby="nlSubTitle">
    <div class="container">
      <div class="nl-subscribe-box">
        <p class="kicker">매일 아침 8시 · 새 호 소식</p>
        <h2 id="nlSubTitle">새 뉴스레터가 나오면 가장 먼저 알려 드립니다</h2>
        <p class="nl-subscribe-lead">
          같은 뉴스레터를 네이버 블로그에도 매일 아침 글로 올립니다.
          카카오톡 독자 알림방에 들어오시면 새 호가 나올 때마다 알림을 받아 보실 수 있습니다.
        </p>
        <div class="nl-hero-actions">
          <a class="btn btn-gold" href="{kakao}" target="_blank" rel="noopener">카카오톡 독자 알림방 열기<span class="cta-arrow" aria-hidden="true">↗</span><span class="sr-only"> (새 창)</span></a>
          <a class="btn btn-ghost" href="{blog}" target="_blank" rel="noopener">네이버 블로그에서 보기<span class="cta-arrow" aria-hidden="true">↗</span><span class="sr-only"> (새 창)</span></a>
          <a class="btn btn-ghost" href="../">← 공식 홈페이지로 돌아가기</a>
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <strong>NA RUN AI 크리에이터 연구소</strong>
      <p>이야기를 만들고, 지식과 경험을 출판하다.</p>
    </div>
    <ul class="footer-links">
      <li><a href="../#about">연구소 소개</a></li>
      <li><a href="../#essay">에세이 시리즈</a></li>
      <li><a href="./">AI 뉴스레터</a></li>
      <li><a href="../#picture">그림동화</a></li>
      <li><a href="../#books">출판 도서관</a></li>
      <li><a href="../#studio">AI 스튜디오</a></li>
      <li><a href="../#web">제작 의뢰</a></li>
      <li><a href="../#videos">대표 영상</a></li>
      <li><a href="../#contact">문의</a></li>
      <li class="footer-cafe"><a href="{cafe}" target="_blank" rel="noopener">네이버 카페<span class="sr-only"> (새 창)</span></a><span class="footer-cafe-note">- 카페에 가입하시면 필요한 강의 원본을 다운 받을 수 있습니다. -</span></li>
      <li><a href="{blog}" target="_blank" rel="noopener">부산 북구 별빛 길잡이 (네이버 블로그)<span class="sr-only"> (새 창)</span></a></li>
      <li><a href="{upaper}" target="_blank" rel="noopener" data-upaper-store>유페이퍼 작가 서점<span class="sr-only"> (새 창)</span></a></li>
      <li><a href="{kakao}" target="_blank" rel="noopener">카카오톡 독자 알림방<span class="sr-only"> (새 창)</span></a></li>
    </ul>
    <div class="footer-legal">
      <p>운영자: 별빛길잡이 나승천 · 문의: <a href="mailto:glassinkorea@daum.net">glassinkorea@daum.net</a></p>
      <p>이 뉴스레터는 매일 아침 국내·해외 AI 소식을 정리해 나누는 개인 기록이며, 소개한 기사의 저작권은 각 언론사에 있습니다.</p>
      <p>© <span id="year">2026</span> NA RUN AI 크리에이터 연구소. All rights reserved.</p>
    </div>
  </div>
</footer>

</body>
</html>
""".format(
        title_seo=e(title_seo), desc_seo=e(desc_seo), og_title=e(og_title), og_image=e(OG_IMAGE),
        archive=ARCHIVE, css_ver=CSS_VER, nl_css_ver=NWSLETTER_CSS_VER, ld=ld,
        facts=facts, latest_id=latest_id, latest_label=e(latest["label"]),
        kakao=KAKAO, blog=BLOG, cafe=CAFE, upaper=UPAPER, toc=toc, articles=articles,
    )


def main():
    with open(DATA, encoding="utf-8") as f:
        data = json.load(f)
    if not data.get("issues"):
        print("issues 가 비어 있습니다:", DATA, file=sys.stderr)
        return 1
    out = render(data)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(out)
    print("wrote", OUT, len(out.encode("utf-8")), "bytes;", len(data["issues"]), "issues")
    return 0


if __name__ == "__main__":
    sys.exit(main())
