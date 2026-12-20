/* Ziyaret ölçümü için onay bandı.
   OpenReplay yalnızca ziyaretçi "Kabul et" derse başlar.
   Kurulum: OpenReplay > Preferences > Projects'teki proje anahtarını PROJE_ANAHTARI'na yaz.
   Boş kaldıkça bant çıkmaz, hiçbir ölçüm yapılmaz. Tracker: @openreplay/tracker 19.0.7 (MIT), bu klasörde.
   (OpenReplay Cloud oynatıcısı 19.0 sürümünde; 20.x kayıtları uyarı veriyordu.)
   Linkteki ?k=... kaynağı (ör. ig07) oturuma 'kaynak' olayı ve metadata olarak eklenir. */
{
  const PROJE_ANAHTARI = 'hsEJQQP61jZpUclAxUMC';
  const KEY = 'cbs-olcum-onayi';
  const BASE = (document.currentScript && document.currentScript.src) || location.href;

  const get = () => { try { return localStorage.getItem(KEY) } catch (e) { return null } };
  const set = v => { try { localStorage.setItem(KEY, v) } catch (e) {} };

  function baslat() {
    if (!PROJE_ANAHTARI || window.__orStarted) return;
    window.__orStarted = true;
    const s = document.createElement('script');
    s.src = new URL('openreplay-tracker.js', BASE).href;
    s.onload = () => {
      try {
        const t = new window.ORTracker({ projectKey: PROJE_ANAHTARI, respectDoNotTrack: true });
        const k = (new URLSearchParams(location.search).get('k') || '').slice(0, 40);
        Promise.resolve(t.start()).then(() => {
          if (!k) return;
          try { t.setMetadata('kaynak', k) } catch (e) {}
          try { t.event('kaynak', { k: k }) } catch (e) {}
        }).catch(() => {});
      } catch (e) {}
    };
    document.head.appendChild(s);
  }

  function bant() {
    const d = document.createElement('div');
    d.id = 'onay';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Ölçüm onayı');
    d.innerHTML =
      '<p>Rehberi geliştirmek için sayfanın nasıl okunduğunu (kaydırma, tıklama) anonim olarak ölçmek istiyorum. ' +
      'Adın, e-postan ya da Instagram hesabın kaydedilmez. <a href="' + new URL('../gizlilik.html', BASE).href + '">Ayrıntılar</a></p>' +
      '<div><button type="button" id="onay-red">Hayır</button><button type="button" id="onay-ok">Kabul et</button></div>';
    const css = document.createElement('style');
    css.textContent =
      '#onay{position:fixed;left:12px;right:12px;bottom:12px;max-width:640px;margin:0 auto;z-index:50;' +
      'background:light-dark(#fff,#1a2236);color:inherit;border:1px solid light-dark(#e8eaf0,#273049);border-radius:16px;' +
      'box-shadow:0 8px 28px rgba(0,0,0,.18);padding:14px 16px;font:15px/1.5 Poppins,system-ui,sans-serif}' +
      '#onay p{margin:0 0 10px}#onay div{display:flex;gap:10px;justify-content:flex-end}' +
      '#onay button{font:600 15px Poppins,sans-serif;border:0;border-radius:99px;padding:10px 18px;min-height:44px;cursor:pointer}' +
      '#onay-ok{background:#ea580c;color:#fff}#onay-red{background:light-dark(#f2f5fb,#273049);color:inherit}';
    document.head.appendChild(css);
    document.body.appendChild(d);
    d.querySelector('#onay-ok').onclick = () => { set('evet'); d.remove(); baslat() };
    d.querySelector('#onay-red').onclick = () => { set('hayir'); d.remove() };
  }

  const v = get();
  if (v === 'evet') baslat();
  else if (v !== 'hayir' && PROJE_ANAHTARI) bant();
  window.olcumTercihiSifirla = () => { try { localStorage.removeItem(KEY) } catch (e) {} location.reload() };
}
