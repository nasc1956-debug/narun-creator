/* 신간 전용 랜딩페이지 — 서점 링크 활성화 · 출시 알림 스크립트
   (books/naechaek/app.js 와 같은 동작. 설정은 이 폴더의 config.js)
   지금은 모든 서점이 승인 대기라 BOOK_LINKS 가 비어 있어 카드가 그대로 유지됩니다. */
(function () {
  'use strict';

  var LINKS = window.BOOK_LINKS || window.NAECHAEK_LINKS || {};
  var NOTIFY_BOX = window.BOOK_NOTIFY || window.NAECHAEK_NOTIFY || {};
  var NOTIFY = NOTIFY_BOX.kakaoOpenChat || window.BOOK_NOTIFY_URL || 'https://open.kakao.com/o/gBLdl51i';
  var CAFE = NOTIFY_BOX.naverCafe || 'https://cafe.naver.com/narunaicreator';
  var EMAIL = (NOTIFY_BOX.notifyEmailForm || window.BOOK_EMAIL_FORM_URL || '').trim();

  var LABEL = {
    upaper: '유페이퍼에서 구매하기',
    kmong: '크몽에서 구매하기',
    ppl: '교보문고에서 구매하기',
    bookk: '부크크에서 구매하기'
  };

  function activate(card, url, id) {
    var btn = card.querySelector('[data-buy-btn]');
    var status = card.querySelector('[data-status]');
    var notify = card.querySelector('[data-notify]');
    var info = card.querySelector('.store-info-link');
    if (!btn) return;
    btn.disabled = false;
    btn.removeAttribute('aria-disabled');
    btn.classList.remove('is-disabled');
    btn.classList.add('is-active');
    btn.setAttribute('href', url);
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener');
    btn.textContent = LABEL[id] || '지금 구매하기';
    card.classList.remove('is-pending');
    card.classList.add('is-sale');
    if (status) {
      status.textContent = '판매 중';
      status.classList.remove('status-pending');
      status.classList.add('status-sale');
    }
    if (notify) notify.hidden = true;
    if (info) info.hidden = true;
    var note = card.querySelector('[data-note]');
    if (note) note.textContent = '판매가 열렸습니다. 아래 버튼으로 바로 구매하실 수 있습니다.';
  }

  function init() {
    var cards = document.querySelectorAll('[data-store]');
    Array.prototype.forEach.call(cards, function (card) {
      var id = card.getAttribute('data-store');
      var url = (LINKS[id] || '').trim();
      if (url) activate(card, url, id);

      var notify = card.querySelector('[data-notify]');
      if (notify) notify.href = NOTIFY;
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-cafe-link]'), function (a) {
      a.href = CAFE;
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-notify-email]'), function (a) {
      if (EMAIL) { a.href = EMAIL; a.hidden = false; } else { a.hidden = true; }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
