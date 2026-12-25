/* Reports which site a visit came from and which page it opened. No cookie, no id; the server keeps only the first three parts of the address.
 * Open any page with ?notrack to leave your own visits out on this device, ?notrack=0 to count them again. */
(function () {
  try {
    var url = document.currentScript.getAttribute('data-url'), query = new URLSearchParams(location.search);
    if (query.has('notrack')) { if (query.get('notrack') === '0') localStorage.removeItem('visit_off'); else localStorage.setItem('visit_off', '1'); }
    if (!/(^|\.)aiseason\.net$/.test(location.hostname) || navigator.webdriver || localStorage.getItem('visit_off')) return;
    var nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type !== 'navigate') return; // reload, back and forward are not new visits
    var safe = function (s, n) { return String(s || '').replace(/[^\w\/:.%~-]/g, '').slice(0, n); };
    var from = document.referrer ? new URL(document.referrer).origin + '/' : '';
    var send = function (event, to) {
      navigator.sendBeacon(url + '?e=' + event + '&p=' + safe(location.pathname, 300) + '&r=' + safe(from, 200) + '&utm_source=' + safe(query.get('utm_source'), 60) +
        '&z=' + safe(Intl.DateTimeFormat().resolvedOptions().timeZone, 60) + (to ? '&t=' + safe(to, 200) : ''));
    };
    send('visit');
    var seconds = 0, timer = setInterval(function () {
      if (document.visibilityState === 'visible' && ++seconds === 15) { clearInterval(timer); send('read'); }
    }, 1000);
    // which of the FRIENDS links people follow
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[data-friend]'); if (a) send('friend', a.href); });
  } catch (e) {}
})();
