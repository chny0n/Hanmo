/* PC 전용 정책: 모바일·태블릿 환경이면 어떤 페이지에서든 PC 이용 안내 페이지로 이동합니다. */
(function enforcePcOnly() {
  'use strict';
  const device = window.navigator;
  const ua = String(device.userAgent || '');
  const ipadDesktopMode = /Macintosh/i.test(ua) &&
    device.platform === 'MacIntel' && Number(device.maxTouchPoints) > 1;
  const mobileAgent = /Android|iPhone|iPad|iPod|Windows Phone|IEMobile|BlackBerry|BB10|PlayBook|webOS|Kindle|Silk|Opera Mini|Opera Mobi|Mobi|Tablet/i.test(ua);
  const blocked = device.userAgentData?.mobile === true || mobileAgent || ipadDesktopMode;
  window.HanmoPcOnly = Object.freeze({blocked});
  if (!blocked) return;

  // 안내 페이지는 이 스크립트를 불러오지 않으므로 이동이 반복되지 않습니다.
  const root = new URL('../', document.currentScript?.src || window.location.href);
  document.documentElement.setAttribute('data-hanmo-pc-only', 'blocked');
  // 이동하기 전에 원래 화면이 잠깐 보이거나 조작되지 않도록 숨깁니다.
  const style = document.createElement('style');
  style.textContent = 'html[data-hanmo-pc-only="blocked"] { visibility: hidden !important; }';
  document.head.appendChild(style);
  window.location.replace(new URL('html/pc-only.html', root).href);
})();
