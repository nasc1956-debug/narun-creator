/* 『내 책 한 권 내는 법』 랜딩페이지 — 서점 링크 활성화 · 출시 알림 스크립트 */
(function () {
  'use strict';

  var LINKS = window.NAECHAEK_LINKS || {};
  var NOTIFY_BOX = window.NAECHAEK_NOTIFY || {};
  var NOTIFY = NOTIFY_BOX.kakaoOpenChat || window.NAECHAEK_NOTIFY_URL || 'https://open.kakao.com/o/gBLdl51i';
  var CAFE = NOTIFY_BOX.naverCafe || 'https://cafe.naver.com/narunaicreator';
  var EMAIL = (NOTIFY_BOX.notifyEmailForm || window.NAECHAEK_EMAIL_FORM_URL || '').trim();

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
      if (notify) {
        notify.href = NOTIFY;
      }
    });

    /* 하단 배너 등의 네이버 카페 보조 링크 */
    Array.prototype.forEach.call(document.querySelectorAll('[data-cafe-link]'), function (a) {
      a.href = CAFE;
    });

    /* 이메일 출시 알림 신청(구글 폼) — config.js의 notifyEmailForm에 주소가 들어오면 저절로 나타납니다 */
    Array.prototype.forEach.call(document.querySelectorAll('[data-notify-email]'), function (a) {
      if (EMAIL) {
        a.href = EMAIL;
        a.hidden = false;
      } else {
        a.hidden = true;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
