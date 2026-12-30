/* ============================================================
 * PENGHUBUNG KE GOOGLE APPS SCRIPT
 * Semua data lewat satu alamat (GAS_URL). Tidak ada kunci atau rahasia di sini:
 * login, hak akses, dan aturan stok diperiksa di server.
 * ============================================================ */
(function () {
  const alamat = String(window.GAS_URL || '').trim();
  const siap = /^https:\/\/script\.google\.com\/(a\/)?macros\/([\w.-]+\/)?s\/[\w-]+\/exec$/.test(alamat);

  window.GKD = {
    siap: siap,
    /** Kirim teks JSON, terima teks JSON. */
    async kirim(teks) {
      if (!siap) throw new Error('GAS_URL belum diisi');
      const r = await fetch(alamat, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // selain text/plain memicu preflight yang ditolak Apps Script
        body: teks,
        credentials: 'omit', // akun Google yang terbuka di browser tidak ikut terbawa
        redirect: 'follow',
        cache: 'no-store'
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    },
    langkah() { history.pushState({ gkd: 1 }, ''); },
    saatKembali(f) { window.addEventListener('popstate', f); }
  };

  const lompat = document.querySelector('.lompat');
  if (lompat) lompat.addEventListener('click', ev => { ev.preventDefault(); document.getElementById('layar').focus(); });

  // Berkas tampilan disimpan di perangkat supaya aplikasi terbuka seketika, juga saat sinyal putus
  if ('serviceWorker' in navigator) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(x => console.warn('Mode luring tidak aktif: ' + x.message)); });
})();
