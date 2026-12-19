/* ============================================================
   NA RUN AI 크리에이터 연구소 — main.js
   설정은 js/config.js 에서 바꿉니다.
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.NARUN_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- 공통: 토스트 ---------------- */
  var toastEl = $("#toast");
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add("is-open"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-open");
      setTimeout(function () { toastEl.hidden = true; }, 240);
    }, 3200);
  }

  /* ---------------- 헤더 메뉴 ---------------- */
  var navToggle = $("#navToggle");
  var nav = $("#primaryNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ---------------- 카페 주소 일괄 적용 ---------------- */
  if (CFG.cafeUrl) {
    $$('a[href*="cafe.naver.com/narunaicreator"]').forEach(function (a) { a.href = CFG.cafeUrl; });
  }

  /* ---------------- 블로그 주소 일괄 적용 ---------------- */
  if (CFG.blogUrl) {
    $$('a[data-blog-link], a[href*="blog.naver.com/start2024-"]').forEach(function (a) { a.href = CFG.blogUrl; });
  }

  /* ---------------- 유페이퍼 작가 서점 주소 일괄 적용 ---------------- */
  if (CFG.upaperUrl) {
    $$('a[data-upaper-store]').forEach(function (a) { a.href = CFG.upaperUrl; });
  }

  /* ---------------- 연도 ---------------- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------- 등장 효과 ---------------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------- 도서관 ---------------- */
  var grid = $("#bookGrid");
  var filtersEl = $("#bookFilters");
  var countEl = $("#bookCount");
  var books = [];
  var activeCat = "all";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function bookCard(book) {
    var sale = book.status === "sale";
    /* 전용 랜딩페이지(책 구성·서점별 판매 현황·저자 소개) — books.json 의 landing 값이 있으면 맨 위에 버튼을 붙입니다 */
    var landing = book.landing
      ? '<a class="book-link book-link-landing" href="' + esc(book.landing) + '">📖 전용 페이지 보기 <span class="cta-arrow" aria-hidden="true">→</span></a>'
      : "";
    var links = landing + (book.links || []).map(function (l) {
      return '<a class="book-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
        esc(l.label) + '<span class="sr-only"> (새 창)</span></a>';
    }).join("");
    if (!links) {
      links = '<span class="book-link is-pending">심사 대기 중 · 링크 준비 전</span>';
    }
    var meta = "";
    meta += '<div><dt>출간일</dt><dd>' + esc(book.published) + "</dd></div>";
    if (book.price) meta += '<div><dt>정가</dt><dd>' + esc(book.price) + "</dd></div>";
    if (book.pages) meta += '<div><dt>분량</dt><dd>' + esc(book.pages) + "</dd></div>";
    if (book.format) meta += '<div><dt>형태</dt><dd>' + esc(book.format) + "</dd></div>";
    if (book.isbn) meta += '<div><dt>ISBN</dt><dd>' + esc(book.isbn) + "</dd></div>";

    var qrHtml = "";
    if (book.qr) {
      qrHtml = '<div class="book-qr">' +
        '<img src="' + esc(book.qr) + '" alt="' + esc(book.title) + ' 판매 페이지 QR 코드" loading="lazy" width="360" height="360">' +
        '<p><strong>QR로 바로 보기</strong>스마트폰 카메라로 찍으면 판매 페이지로 이동합니다.</p>' +
        '</div>';
    }

    return '' +
      '<article class="book-card" data-cat="' + esc(book.category) + '">' +
        '<div class="book-cover-wrap">' +
          '<img src="' + esc(book.cover) + '" alt="' + esc(book.coverAlt) + '" loading="lazy" decoding="async" width="700" height="1000">' +
          '<span class="book-badge' + (sale ? "" : " pending") + '">' + esc(sale ? "판매 중" : "심사 대기") + "</span>" +
        "</div>" +
        '<div class="book-body">' +
          '<p class="book-cat">' + esc(book.categoryLabel) + "</p>" +
          '<h3 class="book-title">' + esc(book.title) + "</h3>" +
          (book.subtitle ? '<p class="book-sub">' + esc(book.subtitle) + "</p>" : "") +
          '<p class="book-summary">' + esc(book.summary) + "</p>" +
          '<dl class="book-meta">' + meta + "</dl>" +
          '<p class="book-status"><strong>' + esc(book.statusLabel) + "</strong>" +
            (book.statusNote ? '<span class="note">' + esc(book.statusNote) + "</span>" : "") +
          "</p>" +
          '<div class="book-actions">' + links + "</div>" +
          qrHtml +
        "</div>" +
      "</article>";
  }

  function renderBooks() {
    if (!grid) return;
    var list = activeCat === "all" ? books : books.filter(function (b) { return b.category === activeCat; });
    grid.innerHTML = list.map(bookCard).join("");
    grid.hidden = false;
    if (countEl) {
      var label = activeCat === "all" ? "전체" : (catLabel(activeCat));
      countEl.textContent = label + " " + list.length + "권";
    }
  }

  function catLabel(id) {
    var c = (cats || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }

  var cats = [];

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = cats.map(function (c) {
      var n = c.id === "all" ? books.length : books.filter(function (b) { return b.category === c.id; }).length;
      return '<button type="button" class="filter-btn" data-cat="' + esc(c.id) + '" aria-pressed="' +
        (c.id === activeCat ? "true" : "false") + '">' + esc(c.label) +
        '<span class="num">' + n + "</span></button>";
    }).join("");
    $$(".filter-btn", filtersEl).forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat");
        $$(".filter-btn", filtersEl).forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderBooks();
      });
    });
  }

  function loadBooks() {
    var url = CFG.booksData || "data/books.json";
    fetch(url, { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (data) {
        books = data.books || [];
        cats = data.categories || [{ id: "all", label: "전체" }];
        if (!cats.length || cats[0].id !== "all") cats.unshift({ id: "all", label: "전체" });
        renderFilters();
        renderBooks();
        var note = $("#libraryNote");
        if (note && data.updated) {
          note.innerHTML = "· 심사 대기 도서는 유페이퍼·부크크 심사가 끝나면 판매 링크가 열립니다." +
            "<br>· 종이책은 부크크에서 심사 중이며, 승인되면 구매 링크를 이곳에 더합니다." +
            "<br>· 도서 정보 최종 확인: <time datetime=\"" + esc(data.updated) + "\">" + esc(data.updated.replace(/-/g, ". ")) + "</time>";
        }
      })
      .catch(function (err) {
        if (countEl) countEl.textContent = "도서 목록을 불러오지 못했습니다.";
        if (grid) {
          grid.hidden = false;
          grid.innerHTML = '<p class="notice">도서 목록을 불러오지 못했습니다. 새로 고침하시거나 ' +
            '<a href="' + esc(CFG.cafeUrl || "#") + '" target="_blank" rel="noopener">네이버 카페</a>에서 책 소식을 확인해 주세요.</p>';
        }
        console.warn("[books] load failed:", err);
      });
  }

  if (grid) loadBooks();

  /* ---------------- 홍보글 원클릭 복사 ---------------- */
  var copyPromoBtn = $("#copyPromoBtn");
  var copyPromoNote = $("#copyPromoNote");
  if (copyPromoBtn) {
    copyPromoBtn.addEventListener("click", function () {
      fetch("assets/NA_RUN_AI_신간홍보글.txt", { cache: "no-cache" })
        .then(function (r) {
          if (!r.ok) throw new Error("HTTP " + r.status);
          return r.text();
        })
        .then(function (txt) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(txt);
          }
          var ta = document.createElement("textarea");
          ta.value = txt;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        })
        .then(function () {
          if (copyPromoNote) copyPromoNote.textContent = "신간 홍보글 전체가 복사되었습니다! 카페나 블로그에 바로 붙여 넣으세요.";
        })
        .catch(function () {
          if (copyPromoNote) copyPromoNote.textContent = "자동 복사에 실패했습니다. ‘홍보글(.txt) 저장’ 버튼을 눌러 확인해 주세요.";
        });
    });
  }

  /* ---------------- 문의 폼 ---------------- */
  var contact = CFG.contact || {};
  var form = $("#contactForm");
  var pendingBox = $("#formPending");
  var readyBox = $("#formReady");
  var googleBox = $("#formGoogle");
  var googleBtn = $("#googleFormBtn");
  var submitBtn = $("#cf-submit");
  var mailtoBtn = $("#mailtoBtn");
  var copyBtn = $("#copyBtn");
  var formNote = $("#formNote");
  var formError = $("#formError");
  var mode = contact.mode || "pending";

  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function composeMessage() {
    var name = fieldValue("cf-name");
    var email = fieldValue("cf-email");
    var subject = fieldValue("cf-subject") || "홈페이지 문의";
    var body = fieldValue("cf-message");
    var lines = [];
    lines.push("문의 종류: " + subject);
    lines.push("이름: " + (name || "(미입력)"));
    lines.push("이메일: " + (email || "(미입력)"));
    lines.push("");
    lines.push(body || "(문의 내용 없음)");
    lines.push("");
    lines.push("— NA RUN AI 크리에이터 연구소 홈페이지에서 작성");
    return lines.join("\n");
  }

  function syncMailto() {
    if (!mailtoBtn) return;
    var subject = fieldValue("cf-subject") || "홈페이지 문의";
    var href = "mailto:" + (contact.email || "");
    href += "?subject=" + encodeURIComponent((contact.emailSubject || "[홈페이지 문의]") + " · " + subject);
    href += "&body=" + encodeURIComponent(composeMessage());
    mailtoBtn.href = href;
  }

  function showError(msg) {
    if (!formError) return;
    if (!msg) { formError.hidden = true; formError.textContent = ""; return; }
    formError.textContent = msg;
    formError.hidden = false;
  }

  if (form) {
    /* 1) 아직 접수 시스템이 없는 상태 */
    if (mode === "pending") {
      if (pendingBox) pendingBox.hidden = false;
      if (submitBtn) submitBtn.hidden = true;
      if (mailtoBtn) {
        mailtoBtn.classList.remove("btn-ghost-navy");
        mailtoBtn.classList.add("btn-navy");
      }
      if (formNote) {
        formNote.textContent = "지금은 자동 접수가 연결되어 있지 않습니다. ‘메일로 보내기’는 메일 앱을 열어 직접 보내는 방식이고, ‘문의 내용 복사’는 적은 내용을 그대로 복사합니다.";
      }
    }

    /* 2) FormSubmit 을 거쳐 운영자 이메일로 접수되는 상태 */
    if (mode === "formSubmit" && contact.formAction) {
      if (readyBox) readyBox.hidden = false;
      if (formNote) {
        formNote.textContent = "‘문의 보내기’를 누르면 접수 결과 화면으로 이동합니다." +
          (contact.responseNote ? " 접수된 문의는 " + contact.responseNote : "");
      }
    }

    /* 3) Google 설문지로 보내는 상태 */
    if (mode === "googleForm" && contact.googleFormUrl) {
      if (googleBox) googleBox.hidden = false;
      if (googleBtn) googleBtn.href = contact.googleFormUrl;
      form.hidden = true;
    }

    /* 4) Google Form 으로 직접 전송(formResponse) */
    if (mode === "formAction" && contact.formAction) {
      if (formNote) formNote.textContent = "확인을 누르면 새 창에 구글 설문지의 접수 확인 화면이 열립니다. 그 화면이 보이면 정상 접수된 것입니다.";
    }

    form.addEventListener("input", syncMailto);
    form.addEventListener("change", syncMailto);
    syncMailto();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      showError("");

      var name = fieldValue("cf-name");
      var email = fieldValue("cf-email");
      var message = fieldValue("cf-message");
      var agree = document.getElementById("cf-agree");

      var problems = [];
      if (!name) problems.push("이름");
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) problems.push("이메일");
      if (!message) problems.push("문의 내용");
      if (agree && !agree.checked) problems.push("개인정보 동의");
      if (problems.length) {
        showError("다음 항목을 확인해 주세요: " + problems.join(", "));
        $$("input, textarea", form).concat(agree ? [agree] : []).forEach(function (el) {
          el.setAttribute("aria-invalid", "false");
        });
        return;
      }

      /* FormSubmit(이메일 전달 서비스)로 보내기 */
      if (mode === "formSubmit" && contact.formAction) {
        var subjectValue = fieldValue("cf-subject") || "홈페이지 문의";
        var postfs = document.createElement("form");
        postfs.method = "POST";
        postfs.action = contact.formAction;
        postfs.style.display = "none";
        var payload = {
          name: name,
          email: email,
          "문의 종류": subjectValue,
          message: message,
          _subject: "[NA RUN AI 홈페이지 문의] " + subjectValue,
          _template: "table",
          _captcha: "false"
        };
        Object.keys(payload).forEach(function (key) {
          var input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = payload[key];
          postfs.appendChild(input);
        });
        document.body.appendChild(postfs);
        // 같은 창에서 접수 결과 화면으로 이동합니다. (새 창 방식은 브라우저 팝업 차단에 막힙니다)
        postfs.submit();
        return;
      }

      if (mode !== "formAction" || !contact.formAction) {
        showError("지금은 자동 접수가 연결되어 있지 않습니다. 아래 ‘메일로 보내기’를 눌러 주세요.");
        if (mailtoBtn) mailtoBtn.focus();
        return;
      }

      /* Google Form 으로 실제 전송: 숨은 폼을 새 창으로 보내 접수 확인 화면을 보여 줍니다 */
      var f = contact.fields || {};
      var post = document.createElement("form");
      post.method = "POST";
      post.action = contact.formAction;
      post.target = "_blank";
      post.style.display = "none";
      var map = { name: name, email: email, subject: fieldValue("cf-subject"), message: message };
      Object.keys(map).forEach(function (key) {
        if (!f[key]) return;
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = f[key];
        input.value = map[key];
        post.appendChild(input);
      });
      document.body.appendChild(post);
      post.submit();
      setTimeout(function () {
        if (post.parentNode) post.parentNode.removeChild(post);
      }, 4000);
      form.reset();
      syncMailto();
      toast("문의를 전송했습니다. 새 창의 접수 확인 화면을 확인해 주세요.");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = composeMessage();
        var done = function () {
          toast("복사했습니다. 메일이나 카페 글에 붙여넣어 주세요.");
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
        } else {
          fallbackCopy(text, done);
        }
      });
    }

    if (mailtoBtn) {
      mailtoBtn.addEventListener("click", function (e) {
        if (!fieldValue("cf-message")) {
          e.preventDefault();
          showError("문의 내용을 먼저 적어 주세요.");
          var ta = document.getElementById("cf-message");
          if (ta) ta.focus();
          return;
        }
        showError("");
      });
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (err) { toast("복사하지 못했습니다. 내용을 직접 선택해 주세요."); }
    ta.remove();
  }
})();
