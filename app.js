'use strict';
(function () {
  var $ = function (i) { return document.getElementById(i); };
  var f = $('app'), jam;
  function sedia() { clearTimeout(jam); $('muat').hidden = true; }
  function masalah(t) { $('muat').hidden = false; $('mesej').textContent = t; $('cuba').hidden = false; }
  function buka() {
    if (!navigator.onLine) return masalah('Tiada internet. Sambung internet dan cuba lagi.');
    $('muat').hidden = false; $('cuba').hidden = true; $('mesej').textContent = 'Memuatkan...';
    clearTimeout(jam); jam = setTimeout(function () { masalah('Sambungan perlahan. Tunggu sebentar atau cuba lagi.'); }, 25000);
    f.src = f.dataset.src;
  }
  f.addEventListener('load', function () { if (f.getAttribute('src')) sedia(); });
  $('cuba').addEventListener('click', buka);
  buka();

  /* Tawaran pasang: disorok jika sudah dibuka sebagai app atau pernah ditutup. */
  var app = matchMedia('(display-mode: standalone)').matches || navigator.standalone, minta = null, kunci = 'tutup-pasang' + location.pathname;
  var pernah = false; try { pernah = !!localStorage.getItem(kunci); } catch (e) { /* storan disekat */ }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); minta = e; if (!app && !pernah) $('pasang').hidden = false; });
  addEventListener('appinstalled', function () { $('pasang').hidden = true; });
  if (!app && !pernah && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
    $('cara').textContent = 'Pasang app: tekan butang Kongsi, kemudian "Add to Home Screen".';
    $('btnPasang').hidden = true; $('pasang').hidden = false;
  }
  $('btnPasang').addEventListener('click', function () { if (minta) { minta.prompt(); minta = null; $('pasang').hidden = true; } });
  $('tutup').addEventListener('click', function () { $('pasang').hidden = true; try { localStorage.setItem(kunci, '1'); } catch (e) { /* storan disekat */ } });

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('../sw.js').catch(function () { /* app tetap berfungsi tanpa salinan luar talian */ });
})();
