(function () {
'use strict';
/* ============================================================
 * GUDANG KEBON DJATI — Antarmuka (JavaScript.html)
 * Prinsip:
 * 1. Semua halaman digambar di perangkat dari data yang sudah ada, jadi pindah
 *    menu tidak pernah menunggu server.
 * 2. Kiriman masuk ke antrean, langsung tampil di layar, lalu dikirim di belakang.
 *    Antrean disimpan di perangkat dan aman bila koneksi terputus.
 * 3. Server tetap penentu: bila ditolak, tampilan kembali dan isian dapat diperbaiki.
 * ============================================================ */
const IKON = {"gudang":"<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /><path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /><path d=\"M10 12h4\" />","lonceng":"<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />","cari":"<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />","tanggal":"<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" />","jam":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />","kurang":"<path d=\"M5 12h14\" />","tambah":"<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />","belanja":"<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\" /><path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\" /><circle cx=\"18\" cy=\"20\" r=\"2\" /><circle cx=\"8\" cy=\"20\" r=\"2\" />","daftar":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"M12 11h4\" /><path d=\"M12 16h4\" /><path d=\"M8 11h.01\" /><path d=\"M8 16h.01\" />","buang":"<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","akun":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />","kembali":"<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />","cek":"<path d=\"M20 6 9 17l-5-5\" />","beres":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />","batch":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />","buka":"<path d=\"m6 9 6 6 6-6\" />","tutup":"<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />","lihat":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />","tutupMata":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /><path d=\"m2 2 20 20\" />","kunci":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","salah":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />","awas":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />","nihil":"<path d=\"m13.5 8.5-5 5\" /><path d=\"m8.5 8.5 5 5\" /><circle cx=\"11\" cy=\"11\" r=\"8\" /><path d=\"m21 21-4.3-4.3\" />","kamera":"<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /><circle cx=\"12\" cy=\"13\" r=\"3\" />","muat":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /><path d=\"M21 3v5h-5\" /><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /><path d=\"M8 16H3v5\" />","keluar":"<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />","pin":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\" /><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","orang":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />","kirim":"<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /><path d=\"M20.7 3.3 9.34 14.66\" />","lanjut":"<path d=\"m9 18 6-6-6-6\" />","putus":"<path d=\"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057\" /><path d=\"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78\" /><path d=\"m2 2 20 20\" />","gelap":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />","beranda":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","truk":"<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /><path d=\"M15 18H9\" /><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\" /><circle cx=\"17\" cy=\"18\" r=\"2\" /><circle cx=\"7\" cy=\"18\" r=\"2\" />","olahan":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />","opname":"<path d=\"M13 5h8\" /><path d=\"M13 12h8\" /><path d=\"M13 19h8\" /><path d=\"m3 17 2 2 4-4\" /><path d=\"m3 7 2 2 4-4\" />","nota":"<path d=\"M13 16H8\" /><path d=\"M14 8H8\" /><path d=\"M16 12H8\" /><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\" />","laporan":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"M18 17V9\" /><path d=\"M13 17V5\" /><path d=\"M8 17v-3\" />","setuju":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"m9 14 2 2 4-4\" />","atur":"<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />","uang":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />","toko":"<path d=\"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5\" /><path d=\"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244\" /><path d=\"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05\" />","menu":"<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />","unduh":"<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />","berkas":"<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />","tabel":"<path d=\"M12 3v18\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M3 15h18\" />","riwayat":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" /><path d=\"M12 7v5l4 2\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />","saring":"<path d=\"M10 5H3\" /><path d=\"M12 19H3\" /><path d=\"M14 3v4\" /><path d=\"M16 17v4\" /><path d=\"M21 12h-9\" /><path d=\"M21 19h-5\" /><path d=\"M21 5h-7\" /><path d=\"M8 10v4\" /><path d=\"M8 12H3\" />","bagi":"<path d=\"M16 3h5v5\" /><path d=\"M8 3H3v5\" /><path d=\"M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3\" /><path d=\"m15 9 6-6\" />","ambil":"<path d=\"M12 22V12\" /><path d=\"M16 17h6\" /><path d=\"M21 13V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.675-.955\" /><path d=\"M3.29 7 12 12l8.71-5\" /><path d=\"m7.5 4.27 8.997 5.148\" />","dasbor":"<path d=\"m12 14 4-4\" /><path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />","balik":"<path d=\"M9 14 4 9l5-5\" /><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />"};
const ik = n => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (IKON[n] || '') + '</svg>';
const el = id => document.getElementById(id);
const e = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- Penyimpanan perangkat ---------- */
const LS = {
  baca(k, d) { try { const v = localStorage.getItem('gkd_' + k); return v ? JSON.parse(v) : d; } catch (x) { return d; } },
  tulis(k, v) { try { localStorage.setItem('gkd_' + k, JSON.stringify(v)); return true; } catch (x) { return false; } },
  hapus(k) { try { localStorage.removeItem('gkd_' + k); } catch (x) { /* mode privat */ } }
};
const S = { token: null, versi: null, data: null, hal: 'masuk', par: null, tumpuk: [], antre: [], gagal: [], draf: {}, ref: {}, ui: {}, basi: false, lepas: false, tunda: 0 };
let tampak = null; // data server + kiriman yang masih mengantre
const V = () => tampak || (tampak = susunTampak());
const saya = () => S.data && S.data.u;
const kunciPribadi = k => k + '_' + (saya() ? saya().id : '');
let tSimpan = 0;
function simpanDraf() { clearTimeout(tSimpan); tSimpan = setTimeout(simpanSekarang, 250); }
function simpanSekarang() { if (saya()) LS.tulis(kunciPribadi('draf'), S.draf); }
function simpanAntre() { if (saya()) { LS.tulis(kunciPribadi('antre'), S.antre); LS.tulis(kunciPribadi('gagal'), S.gagal); } }

/* ---------- Logo usaha ---------- */
let logoMemo = null;
const LOGO = () => logoMemo || (logoMemo = LS.baca('logo', null) || { v: '', d: '' });
const LOGO_SAH = /^data:image\/(png|webp);base64,[A-Za-z0-9+\/=]+$/;
/** Logo dari Pengaturan > Tampilan. Bila belum ada, dipakai ikon gudang. Tersimpan di perangkat supaya langsung tampil. */
const lambang = t => LOGO_SAH.test(LOGO().d) ? '<img alt="" src="' + LOGO().d + '" style="height:' + t + 'px;width:auto;max-width:' + t * 3 + 'px;object-fit:contain;border-radius:8px;flex:none">' : '<span class="logo">' + ik('gudang') + '</span>';
function pasangLogo(r) {
  if (!r || !r.logo || r.logo.v === LOGO().v || (r.logo.v && !LOGO_SAH.test(r.logo.d || ''))) return;
  logoMemo = { v: r.logo.v, d: r.logo.d || '' }; LS.tulis('logo', logoMemo);
  const m = document.querySelector('.gmG .merek'); if (m) m.innerHTML = merekMasuk(); if (saya()) bingkai();
}

/* ---------- Format ---------- */
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const tgl = s => /^\d{4}-\d\d-\d\d/.test(s || '') ? Number(s.slice(8, 10)) + ' ' + BLN[Number(s.slice(5, 7)) - 1] + ' ' + s.slice(0, 4) : '';
const fNum = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 3 }), fRp = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const nf = n => fNum.format(n || 0), rp = n => (Math.round(n) < 0 ? '-' : '') + 'Rp ' + fRp.format(Math.abs(Math.round(n || 0)));
const bul = n => Math.round((n + Number.EPSILON) * 1e6) / 1e6;
/** Baca angka gaya Indonesia: 1,5 atau 1.250. Kosong menjadi null. */
function num(s) {
  s = String(s).trim(); if (!s) return null;
  if (/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
  const n = Number(s.replace(',', '.')); return isFinite(n) && n >= 0 ? bul(n) : null;
}
const isian = n => n === null || n === undefined ? '' : String(n).replace('.', ',');
const jam = () => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(Date.now() + (window.GESER || 0)));
const hari = (n) => { const d = new Date(Date.now() + (window.GESER || 0) + 7 * 3600e3 + (n || 0) * 864e5); return d.toISOString().slice(0, 10); };
const kg = (s, n) => { s = String(s).toLowerCase(); return s === 'kg' ? n : /^(g|gr|gram)$/.test(s) ? n / 1000 : null; };
const STATUS = { DIAJUKAN: ['Diajukan', 'tunggu'], DISETUJUI: ['Disetujui', 'baik'], DISERAHKAN: ['Diserahkan', 'baik'], DITOLAK: ['Ditolak', 'masalah'], DIBATALKAN: ['Dibatalkan', ''], DIMINTA: ['Diminta', 'tunggu'], DIBELI: ['Dibeli', 'tunggu'], DITIMBANG: ['Ditimbang', 'baik'], 'TIDAK TERSEDIA': ['Tidak tersedia', 'masalah'], MENUNGGU: ['Menunggu', 'tunggu'] };
const lencana = (t, k) => '<span class="lencana' + (k ? ' l-' + k : '') + '">' + e(t) + '</span>';
const lSt = s => lencana((STATUS[s] || [s])[0], (STATUS[s] || [])[1]);
const PERAN = { pemilik: 'Pemilik', admin: 'Admin Gudang', produksi: 'Tim Produksi', divisi: 'Staf Divisi', finance: 'Finance', belanja: 'Petugas Belanja' };
const brg = k => { const v = V(); if (v._m !== v.brg) { v._m = v.brg; v._i = {}; v.brg.forEach(b => { v._i[b.k] = b; }); } return v._i[k] || { k: k, n: k, s: '', q: 0, b: 0, m: 0 }; };
const labelUser = () => saya().peran === 'divisi' ? saya().divisi : PERAN[saya().peran];

/* ============================================================
 * SERVER DAN ANTREAN
 * ============================================================ */
/** Diisi js/api.js bila aplikasi dibuka dari luar Apps Script. */
const GKD = window.GKD || null;
function api(aksi, data, rid) {
  return new Promise((ok, no) => {
    let usai = false; const t = setTimeout(() => { if (!usai) { usai = true; no(new Error('waktu habis')); } }, 60000);
    const akhir = f => x => { if (usai) return; usai = true; clearTimeout(t); f(x); };
    const isi = JSON.stringify({ aksi: aksi, data: data || {}, token: S.token, rid: rid }), berhasil = akhir(s => { try { ok(JSON.parse(s)); } catch (x) { no(x); } });
    if (GKD) GKD.kirim(isi).then(berhasil, akhir(no)); // frontend di GitHub Pages
    else google.script.run.withSuccessHandler(berhasil).withFailureHandler(akhir(no)).api(isi); // tampilan bawaan Apps Script
  });
}
const idBaru = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12) + Math.random().toString(36).slice(2, 8));

/** Terima data server lalu perbarui layar tanpa mengganggu orang yang sedang mengetik. */
function terima(r) {
  if (r.token) { S.token = r.token; LS.tulis('sesi', { t: S.token, id: r.data.u.id }); }
  if (r.versi) S.versi = r.versi;
  if (r.data && r.data.set && r.data.set.logo !== undefined && r.data.set.logo !== LOGO().v) api('hangat', { logo: LOGO().v }).then(pasangLogo).catch(() => {});
  if (r.data) { S.data = r.data; if (!r.data.u.wajibGanti) LS.tulis('data', { v: S.versi, d: S.data }); }
  segarkan();
}
function segarkan() {
  tampak = null;
  const f = document.activeElement;
  if (f && el('layar').contains(f) && /INPUT|TEXTAREA|SELECT/.test(f.tagName) && f.type !== 'date') { S.basi = true; bingkai(); return; }
  gambar();
}
function kirim(aksi, data) {
  const it = { rid: idBaru(), aksi: aksi, data: data, w: Date.now() };
  S.antre.push(it); simpanAntre(); tampak = null; proses();
  return it.rid;
}
let jalan = false, tCoba = 0;
function proses() {
  clearTimeout(tCoba);
  if (jalan || !S.antre.length || !S.token) return;
  jalan = true; const it = S.antre[0];
  api(it.aksi, it.data, it.rid).then(r => {
    jalan = false;
    if (!r.ok && (r.kode === 'SIBUK' || r.kode === 'SERVER')) return ulang(r.pesan);
    if (!r.ok && (r.kode === 'SESI' || r.kode === 'PIN_AWAL')) return sesiHabis(r.pesan);
    S.lepas = false; S.tunda = 0; S.antre.shift();
    if (r.ok) { S.ref[it.rid] = r.ref; if (S.par === '~' + it.rid) S.par = r.ref; }
    else { S.gagal.unshift({ rid: it.rid, aksi: it.aksi, data: it.data, pesan: r.pesan }); roti(r.pesan, 1); if (r.kode === 'BERUBAH' || r.kode === 'STOK') S.versi = null; }
    simpanAntre();
    if (r.ok) terima(r); else { segarkan(); if (!S.versi) sinkron(); }
    proses();
  }, () => { jalan = false; ulang(); });
}
function ulang() { S.lepas = true; S.tunda = Math.min(60, (S.tunda || 2) * 2); clearTimeout(tCoba); tCoba = setTimeout(proses, S.tunda * 1000); bingkai(); }
let sedangSinkron = false;
function sinkron() {
  if (!S.token || sedangSinkron || jalan || S.antre.length || !saya() || saya().wajibGanti) return Promise.resolve();
  sedangSinkron = true;
  return api('sinkron', { versi: S.versi }).then(r => {
    sedangSinkron = false; const pulih = S.lepas; S.lepas = false;
    if (!r.ok) { if (r.kode === 'SESI' || r.kode === 'PIN_AWAL') sesiHabis(r.pesan); return; }
    if (r.data && !S.antre.length) terima(r); else if (pulih) bingkai();
  }, () => { sedangSinkron = false; S.lepas = true; bingkai(); });
}
function sesiHabis(pesan) {
  const id = saya() && saya().id; simpanSekarang();
  S.token = null; LS.hapus('sesi'); LS.hapus('data'); S.data = null; tampak = null; S.tumpuk = []; S.antreMilik = id;
  if (el('dialog').open) el('dialog').close();
  S.ui.masukInfo = pesan + (S.antre.length ? ' ' + S.antre.length + ' kiriman tetap tersimpan dan dikirim setelah Anda masuk.' : '');
  ke('masuk', null, 1);
}
/** Muat antrean dan isian milik pengguna yang baru masuk. */
function muatPribadi() { S.antre = LS.baca(kunciPribadi('antre'), []); S.gagal = LS.baca(kunciPribadi('gagal'), []); S.draf = LS.baca(kunciPribadi('draf'), {}); S.ui = {}; S.lap = {}; S.am = {}; tampak = null; }

/* ---------- Tampilan seketika: terapkan antrean di atas data server ---------- */
function susunTampak() {
  const d = S.data; if (!d || !d.brg) return d;
  const v = Object.assign({ perlu: { harga: 0, bukti: 0 } }, d); ['brg', 'prm', 'bch', 'wst', 'blj', 'nota', 'uang', 'vnd', 'aju', 'opn', 'kdl'].forEach(k => { v[k] = (d[k] || []).slice(); });
  S.antre.forEach(it => { if (LAPIS[it.aksi]) LAPIS[it.aksi](v, it.data, '~' + it.rid); });
  return v;
}
const ganti = (l, id, f) => { const i = l.findIndex(x => x.id === id); if (i >= 0) l[i] = Object.assign({}, l[i], f(l[i]), { kirim: 1 }); };
const stokUbah = (v, k, f) => { const i = v.brg.findIndex(b => b.k === k); if (i >= 0) v.brg[i] = Object.assign({}, v.brg[i], f(v.brg[i])); };
const LAPIS = {
  'permintaan.buat'(v, d, id) {
    const it = d.item.map(x => { const b = v.brg.find(y => y.k === x.k) || {}; return b.l ? { k: x.k, j: x.j, l: 'DIMINTA' } : { k: x.k, j: x.j, s: null, x: null, a: '' }; }), g = it.some(x => !x.l);
    v.prm.unshift({ id: id, kirim: 1, w: hari() + ' ' + jam(), t: d.tanggal, d: v.u.divisi, o: v.u.nama, g: g ? 'DIAJUKAN' : '', s: g ? 'DIAJUKAN' : 'DIMINTA', z: 0, p: '', c: d.catatan || '', i: it });
  },
  'permintaan.batal'(v, d) { ganti(v.prm, d.id, p => ({ s: 'DIBATALKAN', g: p.g && 'DIBATALKAN', z: 1, i: p.i.map(x => x.l ? Object.assign({}, x, { l: 'DIBATALKAN' }) : x) })); },
  'permintaan.setujui'(v, d) { ganti(v.prm, d.id, p => ({ s: 'DISETUJUI', g: 'DISETUJUI', i: p.i.map(x => { const y = d.item.find(z => z.k === x.k); return x.l || !y ? x : Object.assign({}, x, { s: y.j, a: y.a || '' }); }) })); d.item.forEach(x => stokUbah(v, x.k, b => ({ b: Math.max(0, bul(b.b - x.j)) }))); },
  'permintaan.tolak'(v, d) { ganti(v.prm, d.id, () => ({ s: 'DITOLAK', g: 'DITOLAK', z: 1 })); },
  'permintaan.lepas'(v, d) { ganti(v.prm, d.id, () => ({ s: 'DIBATALKAN', g: 'DIBATALKAN', z: 1 })); },
  'permintaan.serahkan'(v, d) { ganti(v.prm, d.id, p => ({ s: 'DISERAHKAN', g: 'DISERAHKAN', z: 1, p: d.penerima, i: p.i.map(x => { const y = d.item.find(z => z.k === x.k); return x.l || !y ? x : Object.assign({}, x, { x: y.j }); }) })); d.item.forEach(x => stokUbah(v, x.k, b => ({ q: bul(b.q - x.j) }))); },
  'belanja.minta'(v, d, id) { v.blj.unshift({ id: id, kirim: 1, t: d.tanggal, k: d.k, j: d.j, s: 'DIMINTA', u: d.batch || 'Produksi', c: d.catatan || '' }); },
  'belanja.batal'(v, d) { ganti(v.blj, d.id, () => ({ s: 'DIBATALKAN' })); },
  'produksi.bahan'(v, d, id) {
    const n = { p: d.proses, v: 'DIAJUKAN', s: 'DIAJUKAN', h: 'BAHAN', r: d.resep || '', k: d.target, j: d.jumlahTarget, x: '', a: d.alasan || '', b: d.bahan.map(x => ({ k: x.k, j: x.j })) };
    if (d.id) ganti(v.bch, d.id, () => n); else v.bch.unshift(Object.assign({ id: id, kirim: 1, t: hari(), hs: [], rt: [], lb: null, c: '', z: '', o: v.u.nama }, n));
  },
  'produksi.hasil'(v, d) { ganti(v.bch, d.id, () => ({ s: 'DIAJUKAN', h: 'HASIL', x: '', hs: d.hasil, rt: d.retur, lb: d.limbah ? { j: d.limbah, a: d.alasanLimbah } : null })); },
  'produksi.konfirmasi'(v, d) { ganti(v.bch, d.id, () => ({ s: 'DIKONFIRMASI', v: d.tahap === 'HASIL' ? 'SELESAI' : 'PROSES', c: v.u.nama, z: hari() })); },
  'produksi.tolak'(v, d) { ganti(v.bch, d.id, () => ({ s: 'DITOLAK', x: d.alasan })); },
  'waste.catat'(v, d, id) { v.wst.unshift({ id: id, kirim: 1, t: hari(), k: d.k, j: d.j, p: d.penyebab, a: d.alasan, s: 'MENUNGGU', d: v.u.divisi || '', o: v.u.nama, saya: 1, v: 0 }); },
  'waste.setujui'(v, d) { ganti(v.wst, d.id, () => ({ s: 'DISETUJUI' })); },
  'waste.tolak'(v, d) { ganti(v.wst, d.id, () => ({ s: 'DITOLAK', x: d.alasan })); }
};
/** Kembalikan isian yang ditolak server ke formulirnya. */
const PERBAIKI = {
  'permintaan.buat'(d) { const i = {}; d.item.forEach(x => { i[x.k] = x.j; }); S.draf.minta = { tanggal: d.tanggal, item: i, catatan: d.catatan }; ke('minta', null, 1); },
  'belanja.minta'(d) { S.draf.belanja = Object.assign({}, d); ke('belanja', null, 1); },
  'produksi.bahan'(d) { S.draf.batch = Object.assign({}, d); ke('batchisi', d.id || null); },
  'produksi.hasil'(d) { S.draf['hasil_' + d.id] = Object.assign({}, d); ke('batchhasil', d.id); },
  'waste.catat'(d) { S.draf.waste = Object.assign({}, d); ke('wastebaru'); }
};
const NAMA_AKSI = { 'permintaan.buat': 'Permintaan barang', 'permintaan.batal': 'Pembatalan', 'permintaan.setujui': 'Persetujuan permintaan', 'permintaan.serahkan': 'Penyerahan barang', 'permintaan.tolak': 'Penolakan', 'permintaan.lepas': 'Pelepasan pesanan', 'belanja.minta': 'Permintaan belanja', 'belanja.batal': 'Pembatalan belanja', 'produksi.bahan': 'Bahan batch', 'produksi.hasil': 'Hasil batch', 'produksi.konfirmasi': 'Konfirmasi batch', 'produksi.tolak': 'Penolakan batch', 'waste.catat': 'Catatan waste', 'waste.setujui': 'Persetujuan waste', 'waste.tolak': 'Penolakan waste' };
function kartuGagal() {
  return S.gagal.map(g => '<div class="kartu rapat"><div class="baris"><b>' + e(NAMA_AKSI[g.aksi] || NAKSI[g.aksi] || g.aksi) + '</b>' + lencana('Gagal terkirim', 'masalah') + '</div><p class="kecil">' + e(g.pesan) + '</p><div class="' + (PERBAIKI[g.aksi] ? 'dua' : '') + '">' + (PERBAIKI[g.aksi] ? tombol('Perbaiki', 'perbaiki', g.rid) : '') + tombol('Hapus', 'hapusGagal', g.rid) + '</div></div>').join('');
}

/* ============================================================
 * NAVIGASI
 * ============================================================ */
const MENU = {
  divisi: [['minta', 'belanja', 'Minta barang'], ['permintaan', 'daftar', 'Permintaan saya'], ['waste', 'buang', 'Waste'], ['akun', 'akun', 'Akun']],
  produksi: [['batch', 'batch', 'Batch saya'], ['belanja', 'belanja', 'Belanja'], ['stok', 'gudang', 'Stok'], ['waste', 'buang', 'Waste'], ['akun', 'akun', 'Akun']],
  belanja: [['dbelanja', 'belanja', 'Daftar'], ['notasaya', 'nota', 'Nota saya'], ['uangsaya', 'uang', 'Uang belanja'], ['akun', 'akun', 'Akun']],
  finance: [['pendapatan', 'laporan', 'Pendapatan'], ['uang', 'uang', 'Uang'], ['tagihan', 'nota', 'Tagihan'], ['laporan', 'berkas', 'Laporan'], ['akun', 'akun', 'Akun']],
  admin: [['beranda', 'beranda', 'Beranda'], ['dashboard', 'dasbor', 'Dashboard'], ['antrean', 'daftar', 'Permintaan'], ['ambil', 'ambil', 'Pengambilan'], ['masukbrg', 'truk', 'Barang Masuk'], ['stok', 'gudang', 'Stok Barang'], ['produksi', 'batch', 'Produksi'], ['olahan', 'olahan', 'Olahan'], ['waste', 'buang', 'Waste'], ['opname', 'opname', 'Opname'], ['tagihan', 'nota', 'Tagihan'], ['laporan', 'laporan', 'Laporan'], ['closing', 'kunci', 'Closing'], ['akun', 'akun', 'Akun']]
};
MENU.pemilik = [['dashboard', 'beranda', 'Dashboard'], ['persetujuan', 'setuju', 'Persetujuan'], ...['stok', 'antrean', 'ambil', 'masukbrg', 'produksi', 'olahan', 'waste', 'opname', 'tagihan', 'laporan', 'closing'].map(h => MENU.admin.find(m => m[0] === h)), ['pengaturan', 'atur', 'Pengaturan'], ['akun', 'akun', 'Akun']];
/** Admin yang sedang menggantikan pemilik ikut melihat menu Persetujuan. */
const menu = () => { const p = saya().peran, m = MENU[p]; return p === 'admin' && V() && V().set && V().set.delegasi ? [m[0], MENU.pemilik[1], ...m.slice(1)] : m; };
const menuSamping = () => /^(admin|pemilik)$/.test(saya().peran);
const INDUK = { tinjau: 'minta', terkirim: 'minta', prm: 'permintaan', wastebaru: 'waste', batchisi: 'batch', batchhasil: 'batch', batchlihat: 'batch', proses: 'antrean', cek: 'produksi', gantipin: 'akun', notabaru: 'dbelanja', timbang: 'masukbrg', barang: 'stok', awal: 'stok', massal: 'stok', belanjabaru: 'masukbrg', kedaluwarsa: 'stok', hitung: 'opname', resep: 'produksi', ajukan: 'tagihan', pendapatan: 'laporan', kurang: 'closing' };
const gulir = {};
/** Setiap perpindahan halaman dicatat supaya tombol kembali di HP bekerja di dalam aplikasi. */
function catatLangkah() { try { if (GKD) GKD.langkah(); else google.script.history.push({ h: 1 }); } catch (x) { /* pratinjau */ } }
function ke(hal, par, awal) {
  gulir[S.hal + '|' + (S.par || '')] = el('layar').scrollTop;
  if (awal) S.tumpuk = []; else { S.tumpuk.push([S.hal, S.par]); catatLangkah(); }
  S.hal = hal; S.par = par || null; S.ui.form = null; S.ui.salah = null; S.basi = false;
  gambar(); el('layar').scrollTop = 0;
}
function mundur() {
  const x = S.tumpuk.pop(); S.ui.form = null; S.ui.salah = null;
  if (x) { S.hal = x[0]; S.par = x[1]; } else { S.hal = INDUK[S.hal] || menu()[0][0]; S.par = null; }
  if (S.hal === 'terkirim' || S.hal === 'tinjau') { S.hal = 'minta'; S.tumpuk = []; }
  gambar(); el('layar').scrollTop = gulir[S.hal + '|' + (S.par || '')] || 0;
}
function gambar() {
  S.basi = false;
  const h = HAL[S.hal](S.par) || '', layar = el('layar'), y = layar.scrollTop;
  if (typeof h !== 'string') return; // halaman mengalihkan dirinya sendiri
  layar.innerHTML = h; layar.scrollTop = y; bingkai(); muatFoto();
  const tb = layar.querySelector('.gtab [aria-selected=true]'); if (tb && tb.offsetLeft + tb.offsetWidth > tb.parentNode.clientWidth) tb.parentNode.scrollLeft = tb.offsetLeft - 60;
}
/** Bagian tetap: judul atas, tombol bawah, menu, dan keterangan koneksi. */
function bingkai() {
  const u = saya(), dalam = u && !u.wajibGanti && S.hal !== 'masuk', atas = el('atas'), J = dalam && JUDUL[S.hal];
  atas.hidden = !dalam; atas.className = J ? 'sub' : ''; el('nav').hidden = !dalam || menuSamping(); el('sisi').hidden = !dalam;
  const pasang = (id, h) => { const x = el(id); if (x._h !== h) { x.innerHTML = h; x._h = h; } };
  if (dalam) {
    const j = J && J(S.par);
    const adaBaru = notif().some(n => n.baru), lonceng = '<button class="ikon" data-a="notif" aria-label="Pemberitahuan' + (adaBaru ? ', ada yang baru' : '') + '">' + ik('lonceng') + (adaBaru ? '<span class="titik"></span>' : '') + '</button>', u2 = saya();
    pasang('atas', j ? '<button class="ikon" data-a="mundur" aria-label="Kembali">' + ik('kembali') + '</button><h2 class="judul">' + e(j[0]) + '</h2>' + (j[1] || '') : (menuSamping() ? '<button class="ikon" data-a="bukaMenu" aria-label="Buka menu">' + ik('menu') + '</button>' : '') + '<div class="merek">' + (menuSamping() ? '' : ik('gudang')) + '<h2>Gudang Kebon Djati</h2></div>' + lonceng);
    const kini = menu().some(m => m[0] === S.hal) ? S.hal : INDUK[S.hal];
    const tbl = menu().map(m => '<button data-a="menu" data-x="' + m[0] + '"' + (m[0] === kini ? ' aria-current="page"' : '') + '>' + ik(m[1]) + '<span>' + m[2] + '</span></button>').join('');
    pasang('nav', tbl);
    S.isiMenu = '<div class="merek">' + lambang(40) + '<div><h3>Gudang Kebon Djati</h3><span class="kecil redup">' + e(PERAN[u2.peran]) + '</span></div></div><div class="mn">' + tbl + '</div><div class="kaki"><span class="inisial">' + e(u2.nama.split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase()) + '</span><div><b>' + e(u2.nama) + '</b><div class="kecil redup">' + e(u2.divisi || PERAN[u2.peran]) + '</div></div>' + lonceng + '</div>';
    pasang('sisi', S.isiMenu);
  }
  const b = dalam && BAWAH[S.hal] ? BAWAH[S.hal](S.par) : ''; el('bawah').hidden = !b; pasang('bawah', b || '');
  const k = el('koneksi'), n = S.antre.length; k.hidden = !(dalam && S.lepas);
  if (!k.hidden) pasang('koneksi', ik('putus') + '<span>Koneksi terputus. ' + (n ? n + ' kiriman tersimpan dan akan dikirim otomatis.' : 'Menampilkan data terakhir.') + '</span>');
}

/* ---------- Potongan tampilan ---------- */
const tombol = (t, a, x, k, mati) => '<button class="tombol ' + (k || '') + '" data-a="' + a + '"' + (x !== undefined && x !== null ? ' data-x="' + e(x) + '"' : '') + (mati ? ' disabled' : '') + '>' + t + '</button>';
const isi = (h, k) => '<div class="isi ' + (k || '') + '">' + h + '</div>';
const kepala = (t, kanan, sub) => '<div class="baris kepala"><div><h1>' + e(t) + '</h1>' + (sub ? '<p class="redup">' + sub + '</p>' : '') + '</div>' + (kanan || '') + '</div>';
const bidang = (l, h, salah) => '<label class="bidang"><span>' + e(l) + '</span>' + h + (salah ? '<span class="pesan" role="alert">' + ik('salah') + e(salah) + '</span>' : '') + '</label>';
const angkaIn = (i, x, v, sat, o) => '<div class="masuk ' + ((o && o.k) || '') + '"><input inputmode="decimal" autocomplete="off" data-i="' + i + '" data-x="' + e(x) + '" value="' + e(isian(v)) + '" placeholder="' + ((o && o.p) || '0') + '"' + (o && o.l ? ' aria-label="' + e(o.l) + '"' : '') + '>' + (sat ? '<span class="sat">' + e(sat) + '</span>' : '') + '</div>';
const teksIn = (i, x, v, p, area) => '<div class="masuk"><' + (area ? 'textarea rows="3"' : 'input autocomplete="off"') + ' maxlength="300" data-i="' + i + '" data-x="' + e(x) + '" placeholder="' + e(p || '') + '"' + (area ? '>' + e(v || '') + '</textarea>' : ' value="' + e(v || '') + '">') + '</div>';
const pilihIn = (i, x, v, ops) => '<div class="masuk"><select data-i="' + i + '" data-x="' + e(x) + '">' + ops.map(o => '<option value="' + e(o[0]) + '"' + (o[0] === (v || '') ? ' selected' : '') + '>' + e(o[1]) + '</option>').join('') + '</select>' + ik('buka') + '</div>';
const tglIn = (i, v, l) => '<label class="masuk tgl">' + (l ? '<span class="k redup">' + l + '</span><b>' + tgl(v) + '</b>' : '<span class="k">' + tgl(v) + '</span>') + ik('tanggal') + '<input type="date" aria-label="' + (l || 'Tanggal') + '" data-i="' + i + '" value="' + v + '" min="' + hari() + '" max="' + hari(60) + '"></label>';
const segmen = (a, v, ops) => '<div class="segmen" role="group">' + ops.map(o => '<button data-a="' + a + '" data-x="' + o[0] + '" aria-pressed="' + (o[0] === v) + '">' + e(o[1]) + '</button>').join('') + '</div>';
const cip = (a, v, ops) => '<div class="cip" role="group" aria-label="Saring">' + ops.map(o => '<button data-a="' + a + '" data-x="' + e(o[0]) + '" aria-pressed="' + (o[0] === v) + '">' + e(o[1]) + '</button>').join('') + '</div>';
const cariIn = (i, v) => '<div class="masuk">' + ik('cari') + '<input type="text" enterkeyhint="search" autocomplete="off" data-i="' + i + '" value="' + e(v || '') + '" placeholder="Cari nama atau kode barang..." aria-label="Cari barang"><button class="ikon" data-a="hapusCari" aria-label="Hapus pencarian"' + (v ? '' : ' hidden') + '>' + ik('tutup') + '</button></div>';
const kosong = (i, t, b) => '<div class="kartu kosong"><span class="bulat">' + ik(i) + '</span><p>' + t + '</p>' + (b || '') + '</div>';
const info = (k, i, t) => '<div class="info ' + k + '">' + ik(i) + '<div>' + t + '</div></div>';
const ekor = x => x.kirim ? ' <span class="kecil redup">· Mengirim…</span>' : '';
const nomor = id => id[0] === '~' ? 'Mengirim…' : id;
function roti(t, masalah) { const d = document.createElement('div'); if (masalah) d.className = 'masalah'; d.innerHTML = ik(masalah ? 'salah' : 'beres') + '<span>' + e(t) + '</span>'; el('roti').replaceChildren(d); setTimeout(() => d.remove(), masalah ? 7000 : 3000); }
function dialog(judul, h) { const d = el('dialog'); d.className = ''; S.laciUlang = null; d.innerHTML = '<div class="dk"><h2>' + e(judul) + '</h2><button class="ikon" data-a="tutupDialog" aria-label="Tutup">' + ik('tutup') + '</button></div><div class="di">' + h + '</div>'; if (!d.open) d.showModal(); }
const tutupDialog = () => { S.laciUlang = null; if (el('dialog').open) el('dialog').close(); };
const cocok = (b, q) => !q || (b.n + ' ' + b.k).toLowerCase().indexOf(q) >= 0;
const HARIAN = 'Belanja harian', katOf = b => b.o ? 'Olahan' : b.l ? HARIAN : katNama(b.c);

/* ============================================================
 * HALAMAN
 * ============================================================ */
const HAL = {}, JUDUL = {}, BAWAH = {}, AKSI = {}, INPUT = {};

/* ---------- Masuk dan PIN ---------- */
HAL.masuk = () => {
  const u = S.ui, x = u.masukSalah || {}, kunci = x.kode === 'TERKUNCI', sibuk = u.masukSibuk;
  return '<div class="gerbang"><form class="kartu ' + (kunci ? 'redam' : '') + '" data-f="masuk"><span class="logo">' + ik('gudang') + '</span><h1>Masuk ke Gudang Kebon Djati</h1>' +
    (kunci ? info('masalah', 'kunci', e(x.pesan)) : u.masukInfo ? info('tunggu', 'awas', e(u.masukInfo)) : '') +
    bidang('Username', '<div class="masuk ' + (x.kode === 'USERNAME' ? 'salah' : '') + '"><input name="username" id="fUser" autocomplete="username" autocapitalize="none" spellcheck="false" data-i="masukUser" value="' + e(u.user || '') + '" placeholder="contoh: nama.divisi"></div>', x.kode === 'USERNAME' && x.pesan) +
    bidang('PIN 6 angka', '<div class="masuk pin ' + (x.kode === 'PIN' ? 'salah' : '') + '"><input name="pin" id="fPin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" placeholder="••••••"' + (kunci ? ' disabled' : '') + '></div>', !kunci && x.kode !== 'USERNAME' && x.pesan) +
    '<button class="tombol utama"' + (kunci || sibuk ? ' disabled' : '') + '>' + (sibuk ? 'Memeriksa…' : 'Masuk') + '</button><p class="tengah redup kecil">Lupa PIN? Hubungi pemilik.</p></form></div>';
};
INPUT.masukUser = v => { S.ui.user = v; if (S.ui.masukSalah && S.ui.masukSalah.kode === 'TERKUNCI') { S.ui.masukSalah = null; gambar(); el('fUser').focus(); el('fUser').setSelectionRange(v.length, v.length); } };
const FORM = {};
FORM.masuk = () => {
  const user = el('fUser').value.trim(), pin = el('fPin').value; S.ui.user = user; S.ui.masukInfo = null;
  const salah = (k, p) => { S.ui.masukSibuk = false; S.ui.masukSalah = { kode: k, pesan: p }; gambar(); const f = el(k === 'USERNAME' ? 'fUser' : 'fPin'); if (!f.disabled) f.focus(); };
  if (!user) return salah('USERNAME', 'Isi username Anda.');
  if (!/^\d{6}$/.test(pin)) return salah('PIN', 'PIN terdiri dari 6 angka.');
  if (S.ui.masukSibuk) return;
  S.ui.masukSibuk = true; if (S.ui.masukSalah) { S.ui.masukSalah = null; gambar(); el('fPin').value = pin; }
  tandaiSibuk(document.querySelector('form .utama'), 'Memeriksa…');
  api('masuk', { username: user, pin: pin }).then(r => {
    if (!r.ok) return salah(r.kode, r.pesan);
    S.ui.masukSibuk = false; S.lepas = false; S.token = r.token; S.versi = r.versi; S.data = r.data; muatPribadi();
    if (r.data.u.wajibGanti) return ke('pinbaru', null, 1);
    LS.tulis('sesi', { t: r.token, id: r.data.u.id }); LS.tulis('data', { v: r.versi, d: r.data });
    ke(menu()[0][0], null, 1); proses();
  }, () => salah('KONEKSI', 'Tidak dapat terhubung. Periksa internet lalu coba lagi.'));
};
const mataPin = (id, l, auto) => { const buka = S.ui['mata' + id]; return bidang(l, '<div class="masuk pin"><input id="' + id + '" type="' + (buka ? 'text' : 'password') + '" inputmode="numeric" maxlength="6" autocomplete="' + auto + '" placeholder="••••••"><button type="button" class="ikon" data-a="mata" data-x="' + id + '" aria-label="Tampilkan atau sembunyikan PIN">' + ik('lihat') + '</button></div>'); };
AKSI.mata = id => { const i = el(id), t = i.type === 'password'; i.type = t ? 'text' : 'password'; i.parentNode.querySelector('button').innerHTML = ik(t ? 'tutupMata' : 'lihat'); };
HAL.pinbaru = () => '<div class="gerbang"><form class="kartu" data-f="pin"><span class="logo">' + ik('gudang') + '</span><div><h1>Buat PIN baru</h1><p class="redup" style="margin-top:6px">Demi keamanan, ganti PIN awal Anda dengan PIN 6 angka baru sebelum mulai menggunakan aplikasi.</p></div>' + mataPin('fBaru', 'PIN 6 angka baru', 'new-password') + mataPin('fUlang', 'Ulangi PIN 6 angka baru', 'new-password') + '<div id="pinPesan" role="alert"></div><button class="tombol utama">Simpan PIN &amp; Masuk</button></form></div>';
JUDUL.gantipin = () => ['Ganti PIN'];
HAL.gantipin = () => isi('<form class="kartu form" data-f="pin">' + mataPin('fLama', 'PIN lama', 'current-password') + mataPin('fBaru', 'PIN 6 angka baru', 'new-password') + mataPin('fUlang', 'Ulangi PIN 6 angka baru', 'new-password') + '<div id="pinPesan" role="alert"></div><button class="tombol utama">Simpan PIN</button></form>');
FORM.pin = f => {
  const b = f.querySelector('.tombol'), t = b.innerHTML, pes = p => { el('pinPesan').innerHTML = p ? '<span class="pesan">' + ik('salah') + e(p) + '</span>' : ''; b.disabled = false; b.innerHTML = t; const g = document.querySelector('.gm'); if (g) g.classList.remove('sibuk'); };
  const baru = el('fBaru').value;
  if (!/^\d{6}$/.test(baru)) return pes('PIN baru harus 6 angka.');
  if (baru !== el('fUlang').value) return pes('Kedua PIN belum sama. Ketik ulang PIN baru.');
  pes(''); tandaiSibuk(b, 'Menyimpan…');
  api('pin.ganti', { lama: el('fLama') ? el('fLama').value : '', baru: baru }, idBaru()).then(r => { if (!r.ok) return r.kode === 'SESI' ? sesiHabis(r.pesan) : pes(r.pesan); if (el('fLama') || el('fBaru')) document.activeElement.blur(); S.token = r.token; S.data = r.data || S.data; ke(menu()[0][0], null, 1); terima(r); roti('PIN baru tersimpan'); proses(); }, () => pes('Tidak dapat terhubung. Coba lagi.'));
};

/* ---------- Staf divisi: minta barang ---------- */
const lewatBatas = () => jam() >= V().set.batas;
const minta = () => { const d = S.draf.minta || (S.draf.minta = { tanggal: null, item: {}, catatan: '' }); if (!d.tanggal || d.tanggal < hari()) d.tanggal = hari(lewatBatas() ? 1 : 0); return d; };
const pilihan = () => { const d = minta(); return Object.keys(d.item).filter(k => d.item[k] > 0).map(k => ({ b: brg(k), j: d.item[k] })); };
const tutupBelanja = t => t === hari() && lewatBatas();
const bannerBatas = t => info('tunggu', 'jam', tutupBelanja(t) ? 'Permintaan belanja hari ini sudah ditutup. Pilih tanggal besok untuk barang yang dibelanjakan.' : t === hari() ? 'Permintaan belanja hari ini ditutup pukul ' + V().set.batas.replace(':', '.') : 'Belanja untuk ' + tgl(t) + ' ditutup pukul ' + V().set.batas.replace(':', '.') + ' pada hari itu');
HAL.minta = () => {
  const d = minta(), kat = [HARIAN, ...new Set(V().brg.map(katOf).filter(k => k !== HARIAN))];
  return isi(kepala('Minta barang', lencana(saya().divisi, 'lembut')) + kartuGagal() + cariIn('cariMinta', S.ui.cari) + cip('katMinta', S.ui.kat || '', [['', 'Semua']].concat(kat.map(k => [k, k]))) + '<div id="tglMinta">' + tglIn('tglMinta', d.tanggal, 'Dibutuhkan tanggal') + '</div><div id="banner">' + bannerBatas(d.tanggal) + '</div><div class="daftar" id="daftar">' + daftarMinta() + '</div>');
};
function daftarMinta() {
  const d = minta(), q = (S.ui.cari || '').trim().toLowerCase(), l = V().brg.filter(b => (!S.ui.kat || katOf(b) === S.ui.kat) && cocok(b, q));
  const persis = q && V().brg.some(b => b.n.toLowerCase() === q), tawar = q.length > 1 && !persis ? tombol(ik('tambah') + 'Belanjakan "' + e(S.ui.cari.trim()) + '"', 'mintaBaru', null, 'pas') : '';
  if (!l.length) return S.ui.kat === HARIAN && !q ? kosong('belanja', 'Sayur, buah, dan bahan segar yang dibeli harian. Ketik namanya di kotak cari, atau tambahkan di sini.', tombol(ik('tambah') + 'Tambah barang belanja', 'mintaBaru', null, 'pas')) : kosong('nihil', q ? 'Barang "' + e(S.ui.cari.trim()) + '" belum ada di daftar.' : 'Belum ada barang di kategori ini.', tawar || tombol('Atur ulang pencarian', 'hapusCari', null, 'pas'));
  return l.map(b => {
    const habis = !b.l && b.b <= 0, tutup = b.l && tutupBelanja(d.tanggal), mati = habis || tutup, j = d.item[b.k] || 0;
    return '<div class="kartu rapat brg"><div class="baris"><div class="nm"><b>' + e(b.n) + '</b><span class="kecil redup utuh">' + e(b.k) + '</span><div class="kecil redup">' + (habis ? lencana('Habis', 'masalah') : b.l ? (tutup ? 'Dibelanjakan, tersedia untuk besok' : 'Dibelanjakan · ' + e(b.s)) : 'Gudang, tersedia ' + nf(b.b) + ' ' + e(b.s)) + '</div></div>' +
      '<div class="langkah"><button data-a="langkah" data-x="' + e(b.k) + '" data-n="-1" aria-label="Kurangi ' + e(b.n) + '"' + (mati || !j ? ' disabled' : '') + '>' + ik('kurang') + '</button><input inputmode="decimal" data-i="jmlMinta" data-x="' + e(b.k) + '" value="' + isian(j) + '" aria-label="Jumlah ' + e(b.n) + ' dalam ' + e(b.s) + '"' + (mati ? ' disabled' : '') + '><button class="t" data-a="langkah" data-x="' + e(b.k) + '" data-n="1" aria-label="Tambah ' + e(b.n) + '"' + (mati ? ' disabled' : '') + '>' + ik('tambah') + '</button></div></div></div>';
  }).join('') + (tawar || (S.ui.kat === HARIAN && !q ? tombol(ik('tambah') + 'Tambah barang belanja', 'mintaBaru', null, 'pas') : ''));
}
/** Barang segar yang belum terdaftar: cukup nama, satuan, dan jumlah. */
AKSI.mintaBaru = () => barangBaru((S.ui.cari || '').trim(), (b, j) => { S.ui.cari = ''; S.ui.kat = HARIAN; aturJml(b.k, j); gambar(); roti(b.n + ' ditambahkan ke permintaan'); }, 1);
function aturJml(k, n, dariKetik) {
  const b = brg(k), d = minta(); n = Math.max(0, bul(n || 0));
  if (!b.l && n > b.b) { roti('Stok tersisa ' + nf(b.b) + ' ' + b.s + '. Kurangi jumlah permintaan.', 1); n = b.b; dariKetik = false; }
  if (n) d.item[k] = n; else delete d.item[k];
  const i = el('daftar') && el('daftar').querySelector('input[data-x="' + CSS.escape(k) + '"]');
  if (i) { if (!dariKetik) i.value = isian(n); i.previousSibling.disabled = !n; }
  simpanDraf(); bingkai();
}
AKSI.langkah = (k, t) => aturJml(k, (minta().item[k] || 0) + Number(t.dataset.n));
INPUT.jmlMinta = (v, k) => aturJml(k, num(v), true);
INPUT.cariMinta = v => { S.ui.cari = v; el('daftar').innerHTML = daftarMinta(); tandaCari(v); };
const tandaCari = v => { const b = el('layar').querySelector('[data-a=hapusCari]'); if (b) b.hidden = !v; };
AKSI.hapusCari = () => { S.ui.cari = ''; S.ui.kat = ''; gambar(); };
AKSI.katMinta = k => { S.ui.kat = k; gambar(); };
INPUT.tglMinta = v => { if (!v) return; minta().tanggal = v; simpanDraf(); gambar(); };
BAWAH.minta = () => { const n = pilihan().length; return n ? tombol('Kirim permintaan ' + n + ' barang', 'ke', 'tinjau', 'utama') : ''; };
JUDUL.tinjau = () => ['Tinjau permintaan', lencana(saya().divisi, 'baik')];
HAL.tinjau = () => {
  const d = minta(), l = pilihan(); if (!l.length) { setTimeout(() => S.hal === 'tinjau' && mundur()); return isi(''); }
  const tahan = tutupBelanja(d.tanggal) && l.some(x => x.b.l);
  return isi('<div class="kartu"><div class="baris"><span class="redup">Dibutuhkan tanggal</span><b>' + tgl(d.tanggal) + '</b></div>' + l.map(x => '<hr class="pisah"><div class="baris"><div><b>' + e(x.b.n) + '</b><div class="kecil redup">' + (x.b.l ? 'Dibelanjakan' : 'Gudang, tersedia ' + nf(x.b.b) + ' ' + e(x.b.s)) + '</div></div><b>' + nf(x.j) + ' ' + e(x.b.s) + '</b></div>' + (!x.b.l && x.j > x.b.b ? '<span class="pesan">' + ik('salah') + 'Stok tersisa ' + nf(x.b.b) + ' ' + e(x.b.s) + '. Kurangi jumlah permintaan.</span>' : '')).join('') + '</div>' +
    (tahan ? info('tunggu', 'jam', 'Permintaan belanja hari ini sudah ditutup. Kembali lalu pilih tanggal besok.') : '') +
    '<div class="kartu">' + bidang('Catatan', teksIn('catMinta', '', d.catatan, 'Tambahkan catatan untuk gudang atau petugas belanja (opsional)...', 1)) + '</div>');
};
INPUT.catMinta = v => { minta().catatan = v; simpanDraf(); };
BAWAH.tinjau = () => { const l = pilihan(), d = minta(); return tombol('Kirim permintaan ' + l.length + ' barang', 'kirimMinta', null, 'utama', l.some(x => x.b.l ? tutupBelanja(d.tanggal) : x.j > x.b.b)); };
AKSI.kirimMinta = () => {
  const d = minta(), l = pilihan(); if (!l.length) return;
  const rid = kirim('permintaan.buat', { tanggal: d.tanggal, catatan: d.catatan || '', item: l.map(x => ({ k: x.b.k, j: x.j })) });
  delete S.draf.minta; simpanDraf(); S.ui.kirimTgl = d.tanggal; S.ui.kirimCampur = [l.some(x => !x.b.l) && 'gudang', l.some(x => x.b.l) && 'daftar belanja'].filter(Boolean).join(' dan ');
  ke('terkirim', '~' + rid, 1);
};
HAL.terkirim = id => {
  if (id && id[0] === '~' && S.ref[id.slice(1)]) { S.par = id = S.ref[id.slice(1)]; }
  const gg = S.gagal.find(g => '~' + g.rid === id); if (gg) return isi(kepala('Minta barang') + kartuGagal());
  const jadi = id[0] !== '~';
  return isi('<div class="kartu kosong"><span class="bulat">' + ik(jadi ? 'beres' : 'kirim') + '</span><div><h2>' + (jadi ? 'Permintaan terkirim' : 'Permintaan sedang dikirim') + '</h2><p class="redup" style="margin-top:6px">' + (jadi ? 'Permintaan #' + e(id) + ' untuk tanggal ' + tgl(S.ui.kirimTgl) + ' telah diteruskan ke ' + e(S.ui.kirimCampur) + '.' : 'Permintaan untuk tanggal ' + tgl(S.ui.kirimTgl) + ' sudah tersimpan di perangkat ini. Anda bisa lanjut bekerja.') + '</p></div>' + tombol('Lihat permintaan saya', 'menu', 'permintaan', 'utama') + tombol('Buat permintaan lagi', 'menu', 'minta') + '</div>');
};

/* ---------- Permintaan saya ---------- */
const ringkasItem = p => p.i.map(x => e(brg(x.k).n) + ' (' + nf(x.x !== null && x.x !== undefined ? x.x : x.s || x.j) + ' ' + e(brg(x.k).s) + ')').join(', ');
const kartuPrm = (p, tujuan, olehe) => '<button class="kartu" data-a="ke" data-x="' + tujuan + '" data-p="' + e(p.id) + '"><div class="baris" style="width:100%"><b>' + e(nomor(p.id)) + '</b><span class="cipb">' + lDd(p) + lSt(p.s) + '</span></div><span class="kecil redup">' + (olehe ? e(p.d) + ' · ' + e(p.o) + ' · ' : '') + tgl(p.t) + (p.kirim && p.id[0] !== '~' ? ekor(p) : '') + '</span><hr class="pisah"><span>' + ringkasItem(p) + '</span></button>';
HAL.permintaan = () => {
  const s = S.ui.tabPrm || 'jalan', l = V().prm.filter(p => (s === 'jalan') === !p.z);
  return isi(kepala('Permintaan saya', lencana(saya().divisi, 'baik')) + segmen('tabPrm', s, [['jalan', 'Berjalan'], ['selesai', 'Selesai']]) + kartuGagal() + '<div class="daftar">' + (l.length ? l.map(p => kartuPrm(p, 'prm')).join('') : kosong('daftar', s === 'jalan' ? 'Tidak ada permintaan yang sedang berjalan.' : 'Belum ada permintaan yang selesai.', s === 'jalan' ? tombol('Minta barang', 'menu', 'minta', 'pas') : '')) + '</div>');
};
AKSI.tabPrm = x => { S.ui.tabPrm = x; gambar(); el('layar').scrollTop = 0; };
const cariId = (l, id) => { if (id && id[0] === '~' && S.ref[id.slice(1)]) S.par = id = S.ref[id.slice(1)]; return l.find(x => x.id === id); };
JUDUL.prm = id => { const p = cariId(V().prm, id); return [p ? nomor(p.id) : 'Permintaan', p ? lSt(p.s) : '']; };
function tahapan(l, n, blj) { return '<div class="tahap ' + (blj ? 'blj' : '') + '">' + l.map((t, i) => { const ok = i < n || (n === l.length - 1 && i === n); return '<div class="' + (ok ? 'ok' : i === n ? 'kini' : '') + '"' + (i === n ? ' aria-current="step"' : '') + '><i>' + (ok ? ik('cek') : '') + '</i>' + t + '</div>'; }).join('') + '</div>'; }
HAL.prm = id => {
  const p = cariId(V().prm, id); if (!p) return isi(kosong('daftar', 'Permintaan ini tidak ada lagi di daftar.', tombol('Kembali', 'mundur', null, 'pas')));
  const dua = (a, b) => '<div class="dua"><div><span class="kecil redup">' + a[0] + '</span><div><b>' + a[1] + '</b></div></div>' + (b ? '<div><span class="kecil redup">' + b[0] + '</span><div><b>' + b[1] + '</b></div></div>' : '') + '</div>';
  const batal = p.id[0] !== '~' && !p.kirim && !p.z && saya().peran === 'divisi' && (p.g === 'DIAJUKAN') && p.i.every(x => !x.l || x.l === 'DIMINTA') || (p.id[0] !== '~' && !p.kirim && !p.g && p.i.every(x => x.l === 'DIMINTA'));
  return isi('<div class="kartu">' + dua(['Divisi', e(p.d)], ['Dibutuhkan tanggal', tgl(p.t)]) + '<hr class="pisah"><div class="baris"><span class="kecil redup">' + (p.p ? 'Penerima' : 'Peminta') + '</span><b>' + e(p.p || p.o) + '</b></div>' + (p.c ? '<hr class="pisah"><p class="kecil">' + e(p.c) + '</p>' : '') + '</div>' + p.i.map(x => {
    const b = brg(x.k), st = x.l || p.g, tahap = x.l ? ['DIMINTA', 'DIBELI', 'DITIMBANG'] : ['DIAJUKAN', 'DISETUJUI', 'DISERAHKAN'], n = tahap.indexOf(st), u = ' ' + e(b.s);
    return '<div class="kartu"><div class="baris"><div><h3>' + e(b.n) + '</h3><span class="kecil redup">' + e(x.k) + '</span></div>' + lencana(x.l ? 'Belanja' : 'Gudang', 'lembut') + '</div>' + (n >= 0 ? tahapan(tahap.map(s => STATUS[s][0]), n, x.l) : '<div>' + lSt(st) + '</div>') + '<hr class="pisah">' +
      (x.l || x.s === null || n < 0 ? '<div class="baris"><span class="kecil redup">Diminta</span><b>' + nf(x.j) + u + '</b></div>' : dua(['Diminta', nf(x.j) + u], x.x !== null ? ['Diserahkan', nf(x.x) + u] : ['Disetujui', nf(x.s) + u])) +
      (x.a ? '<div class="info"><div><span class="kecil">' + (st === 'DITOLAK' ? 'Alasan penolakan' : st === 'DIBATALKAN' ? 'Alasan pembatalan' : 'Alasan penyesuaian') + '</span><br>' + e(x.a) + '</div></div>' : '') + '</div>';
  }).join('') + (batal ? tombol('Batalkan permintaan', 'tanyaBatal', p.id, 'bahaya') : ''));
};
AKSI.tanyaBatal = id => dialog('Batalkan permintaan?', '<p>Gudang dan petugas belanja tidak akan memproses ' + e(id) + '.</p>' + tombol('Batalkan permintaan', 'batalPrm', id, 'bahaya') + tombol('Tidak jadi', 'tutupDialog'));
AKSI.batalPrm = id => { tutupDialog(); kirim('permintaan.batal', { id: id }); roti('Permintaan dibatalkan'); mundur(); };

/* ---------- Tim produksi: batch ---------- */
const batchTeks = b => 'Target ' + nf(b.j) + ' ' + brg(b.k).s + ' · ' + (b.h === 'BAHAN' ? (b.s === 'DIAJUKAN' ? 'Bahan terkirim' : b.s === 'DITOLAK' ? 'Bahan ditolak' : 'Bahan dikonfirmasi, isi hasil') : b.s === 'DIAJUKAN' ? 'Hasil terkirim' : b.s === 'DITOLAK' ? 'Hasil ditolak' : 'Selesai');
const batchSt = b => b.s === 'DITOLAK' ? 'tolak' : b.v === 'SELESAI' ? 'selesai' : 'proses';
const lBatch = b => ({ tolak: lencana('Ditolak', 'masalah'), selesai: lencana('Selesai', 'baik'), proses: lencana('Diproses') })[batchSt(b)];
const batchKe = b => b.s === 'DITOLAK' ? (b.h === 'BAHAN' ? 'batchisi' : 'batchhasil') : b.h === 'BAHAN' && b.s === 'DIKONFIRMASI' ? 'batchhasil' : 'batchlihat';
HAL.batch = () => {
  const f = S.ui.fBatch || '', l = V().bch.filter(b => !f || batchSt(b) === f);
  return isi(kepala('Batch saya', tombol(ik('tambah') + 'Batch baru', 'batchBaru', null, 'utama pas')) + cip('fBatch', f, [['', 'Semua'], ['proses', 'Diproses'], ['tolak', 'Ditolak'], ['selesai', 'Selesai']]) + kartuGagal() + '<div class="daftar">' + (l.length ? l.map(b => {
    const isi = '<div class="baris" style="width:100%"><h3>' + e(brg(b.k).n) + '</h3>' + lBatch(b) + '</div><span class="kecil redup">' + e(nomor(b.id)) + ' · ' + tgl(b.t) + (b.kirim && b.id[0] !== '~' ? ekor(b) : '') + '</span>';
    return b.s === 'DITOLAK' ? '<div class="kartu">' + isi + info('masalah', 'awas', 'Alasan penolakan: ' + e(b.x)) + tombol('Perbaiki', 'perbaikiBatch', b.id) + '</div>' : '<button class="kartu" data-a="ke" data-x="' + batchKe(b) + '" data-p="' + e(b.id) + '">' + isi + '<span>' + e(batchTeks(b)) + '</span></button>';
  }).join('') : kosong('batch', f ? 'Tidak ada batch dengan status ini.' : 'Belum ada batch. Mulai dengan menekan Batch baru.')) + '</div>');
};
AKSI.fBatch = x => { S.ui.fBatch = x; gambar(); };
AKSI.batchBaru = () => { if (S.draf.batch && S.draf.batch.id) delete S.draf.batch; ke('batchisi'); };
AKSI.perbaikiBatch = id => {
  const b = V().bch.find(x => x.id === id);
  if (b.h === 'BAHAN') { S.draf.batch = { id: b.id, proses: b.p, resep: b.r, target: b.k, jumlahTarget: b.j, bahan: b.b.map(x => ({ k: x.k, j: x.j })), alasan: b.a }; ke('batchisi', id); }
  else { S.draf['hasil_' + id] = { id: id, hasil: b.hs.map(x => ({ k: x.k, j: x.j, w: x.w || null })), retur: b.rt.map(x => ({ k: x.k, j: x.j })), limbah: b.lb ? b.lb.j : null, alasanLimbah: b.lb ? b.lb.a : '', alasan: (b.a.split('Hasil: ')[1] || '') }; ke('batchhasil', id); }
};
const urutan = n => '<div class="kartu urut">' + ['Bahan', 'Hasil', 'Dikonfirmasi'].map((t, i) => '<span class="' + (i === n ? 'kini' : '') + '"' + (i === n ? ' aria-current="step"' : '') + '><i>' + (i < n ? ik('cek') : i + 1) + '</i>' + t + '</span>').join('<hr>') + '</div>';
const drafBatch = () => S.draf.batch || (S.draf.batch = { proses: 'OLAH', resep: '', target: '', jumlahTarget: null, bahan: [], alasan: '' });
const resepDari = id => V().rsp.find(r => r.id === id);
/** Bandingkan pemakaian dengan resep. Mengembalikan nama bahan di luar batas. */
function lewatResep(d) {
  const r = resepDari(d.resep); if (!r || !d.jumlahTarget) return [];
  const std = {}; r.b.forEach(x => { std[x.k] = x.j * d.jumlahTarget / r.j; }); const n = {}; d.bahan.forEach(x => { n[x.k] = x.j || 0; });
  return Object.keys(Object.assign({}, std, n)).filter(k => Math.abs((n[k] || 0) - (std[k] || 0)) > (std[k] || 0) * r.t / 100 + 1e-6).map(k => brg(k).n);
}
JUDUL.batchisi = () => ['Isi batch', lencana('Langkah 1/3', 'lembut')];
HAL.batchisi = () => {
  const d = drafBatch(), t = d.target && brg(d.target), lw = lewatResep(d);
  return isi(urutan(0) + '<div class="kartu form">' + '<div class="bidang"><span>Jenis proses</span>' + segmen('prosesBatch', d.proses, [['OLAH', 'Olah'], ['POTONG', 'Potong']]) + '</div>' +
    bidang('Resep standar', pilihIn('resepBatch', '', d.resep, [['', 'Tanpa resep']].concat(V().rsp.map(r => [r.id, brg(r.k).n])))) +
    (d.resep ? '' : '<div class="bidang"><span>Barang hasil</span><button class="masuk" data-a="pilihTarget"><span style="flex:1">' + (t ? e(t.n) + ' (' + e(t.k) + ')' : '<span class="redup">Pilih barang olahan</span>') + '</span>' + ik('buka') + '</button></div>') +
    bidang('Target hasil', angkaIn('targetBatch', '', d.jumlahTarget, t ? t.s : '')) + '</div>' +
    '<div class="kartu"><div class="baris"><h3>' + (d.resep ? 'Bahan dari resep' : 'Bahan') + '</h3><span class="kecil redup">' + d.bahan.length + ' bahan</span></div>' + d.bahan.map((x, i) => { const b = brg(x.k); return (i ? '<hr class="pisah">' : '') + '<div class="baris"><div style="flex:1"><b>' + e(b.n) + '</b><div class="kecil" id="sb' + i + '">' + stokBahan(x) + '</div></div>' + angkaIn('bahanJml', i, x.j, '', { k: 'angka', l: 'Jumlah ' + b.n }) + '<span class="unit">' + e(b.s) + '</span><button class="ikon" style="margin:0 -12px 0 -14px" data-a="hapusBahan" data-x="' + i + '" aria-label="Hapus ' + e(b.n) + '">' + ik('tutup') + '</button></div>'; }).join('') + tombol('+ Tambah bahan', 'pilihBahan') + '</div>' +
    '<div id="alasanResep">' + alasanResep(d, lw) + '</div>');
};
const stokBahan = x => { const b = brg(x.k); return b.l && (x.j || 0) > b.b ? '<span class="redup">Masuk saat ditimbang gudang</span>' : (x.j || 0) > b.b ? '<span style="color:var(--bahaya)">Stok tersisa ' + nf(b.b) + ' ' + e(b.s) + '</span>' : '<span class="redup">Tersedia ' + nf(b.b) + ' ' + e(b.s) + '</span>'; };
const alasanResep = (d, lw) => lw.length || d.alasan ? '<div class="kartu">' + (lw.length ? info('tunggu', 'awas', e(lw.join(', ')) + ' di luar batas resep') : '') + bidang('Alasan selisih bahan', teksIn('alasanBatch', '', d.alasan, 'Tulis alasan pemakaian berbeda...')) + '</div>' : '';
const cekAlasanResep = () => { const d = drafBatch(), w = el('alasanResep'); if (w && !w.contains(document.activeElement)) w.innerHTML = alasanResep(d, lewatResep(d)); };
function isiResep() { const d = drafBatch(), r = resepDari(d.resep); if (!r) return; d.target = r.k; const f = (d.jumlahTarget || 0) / r.j; d.bahan = r.b.map(x => ({ k: x.k, j: bul(Math.round(x.j * f * 1000) / 1000) })); }
AKSI.prosesBatch = x => { drafBatch().proses = x; simpanDraf(); gambar(); };
INPUT.resepBatch = v => { const d = drafBatch(); d.resep = v; const r = resepDari(v); if (r) { if (!d.jumlahTarget) d.jumlahTarget = r.j; isiResep(); } else d.bahan = []; simpanDraf(); document.activeElement.blur(); gambar(); };
INPUT.targetBatch = (v, x, t) => { const d = drafBatch(); d.jumlahTarget = num(v); if (d.resep) { isiResep(); const l = el('layar').querySelectorAll('[data-i=bahanJml]'); d.bahan.forEach((b, i) => { if (l[i]) l[i].value = isian(b.j); if (el('sb' + i)) el('sb' + i).innerHTML = stokBahan(b); }); } cekAlasanResep(); simpanDraf(); bingkai(); };
INPUT.bahanJml = (v, i) => { const x = drafBatch().bahan[i]; x.j = num(v); el('sb' + i).innerHTML = stokBahan(x); cekAlasanResep(); simpanDraf(); bingkai(); };
INPUT.alasanBatch = v => { drafBatch().alasan = v; simpanDraf(); bingkai(); };
AKSI.hapusBahan = i => { drafBatch().bahan.splice(Number(i), 1); simpanDraf(); gambar(); };
AKSI.pilihTarget = () => pilihBarang('Pilih barang olahan', b => b.o, b => { drafBatch().target = b.k; simpanDraf(); gambar(); });
AKSI.pilihBahan = () => { const d = drafBatch(); pilihBarang('Tambah bahan', b => b.k !== d.target && !d.bahan.some(x => x.k === b.k) && (d.proses !== 'POTONG' || kg(b.s, 1) !== null), b => { d.bahan.push({ k: b.k, j: null }); simpanDraf(); gambar(); const l = el('layar').querySelectorAll('[data-i=bahanJml]'); if (l.length) l[l.length - 1].focus(); }); };
BAWAH.batchisi = () => { const d = drafBatch(), siap = d.target && d.jumlahTarget > 0 && d.bahan.length && d.bahan.every(x => x.j > 0 && (brg(x.k).l || x.j <= brg(x.k).b)) && (!lewatResep(d).length || (d.alasan || '').trim().length > 2); return tombol('Kirim bahan', 'kirimBahan', null, 'utama', !siap); };
AKSI.kirimBahan = () => { const d = drafBatch(); kirim('produksi.bahan', { id: d.id, proses: d.proses, resep: d.resep, target: d.target, jumlahTarget: d.jumlahTarget, bahan: d.bahan, alasan: d.alasan }); delete S.draf.batch; simpanDraf(); ke('batch', null, 1); roti('Bahan dikirim ke admin gudang'); };

const drafHasil = b => S.draf['hasil_' + b.id] || (S.draf['hasil_' + b.id] = { id: b.id, hasil: [{ k: b.k, j: null, w: null }], retur: [], limbah: null, alasanLimbah: '', alasan: '' });
/** Neraca berat batch. null bila ada bahan yang satuannya bukan berat. */
function neraca(b, d) {
  let m = 0, k = d.limbah || 0;
  for (const x of b.b) { const w = kg(brg(x.k).s, x.j); if (w === null) return null; m += w; }
  d.hasil.forEach(x => { const w = kg(brg(x.k).s, x.j || 0); k += w === null ? x.w || 0 : w; }); d.retur.forEach(x => { k += kg(brg(x.k).s, x.j || 0) || 0; });
  return { m: bul(m), k: bul(k), d: bul(Math.abs(m - k)), terisi: d.hasil.every(x => x.j > 0) };
}
function selisihHasil(b, d) { const u = d.hasil.find(x => x.k === b.k), r = resepDari(b.r), n = (u && u.j) || 0; return b.j ? { n: n, p: Math.round((n - b.j) / b.j * 1000) / 10, wajib: !u || (r && Math.abs(n - b.j) > b.j * r.t / 100 + 1e-6) } : null; }
JUDUL.batchhasil = id => { const b = V().bch.find(x => x.id === id); return ['Isi batch', lencana(b && b.p === 'POTONG' ? 'Potong' : 'Langkah 2/3', 'lembut')]; };
HAL.batchhasil = id => {
  const b = V().bch.find(x => x.id === id); if (!b) return isi(kosong('batch', 'Batch tidak ditemukan.', tombol('Kembali', 'mundur', null, 'pas')));
  if (b.kirim || (b.s === 'DIAJUKAN')) return HAL.batchlihat(id);
  const d = drafHasil(b), satu = b.b.length === 1;
  return isi(urutan(1) + '<div class="kartu form"><h3>Hasil produksi</h3>' + d.hasil.map((x, i) => {
    const h = brg(x.k), brt = kg(h.s, 1) !== null;
    return (i ? '<hr class="pisah">' : '') + '<div class="baris"><b>' + e(h.n) + '</b><span class="baris">' + lencana(h.k, 'lembut') + (i ? '<button class="ikon" data-a="hapusHasil" data-x="' + i + '" aria-label="Hapus ' + e(h.n) + '">' + ik('tutup') + '</button>' : '') + '</span></div><div class="' + (brt ? '' : 'dua') + '">' + bidang('Jumlah', angkaIn('hJml', i, x.j, h.s)) + (brt ? '' : bidang('Berat total', angkaIn('hBrt', i, x.w, 'kg'))) + '</div><div class="bidang"><span>Kedaluwarsa (opsional)</span>' + tglSel('hKd', i, x.kd, 'Tidak ada', { min: hari() }) + '</div>';
  }).join('') + tombol('+ Tambah hasil lain', 'pilihHasil') + b.b.map(x => bidang(satu ? 'Retur bahan' : 'Retur ' + brg(x.k).n, angkaIn('hRetur', x.k, (d.retur.find(r => r.k === x.k) || {}).j, brg(x.k).s))).join('') +
    bidang('Limbah', angkaIn('hLimbah', '', d.limbah, 'kg')) + bidang('Alasan limbah', teksIn('hAlasanLimbah', '', d.alasanLimbah, 'Contoh: sisa adonan')) + '</div><div id="neraca" class="daftar" style="display:flex">' + isiNeraca(b, d) + '</div><div class="kartu"><b id="selisih">' + isiSelisih(b, d) + '</b>' + bidang('Alasan selisih hasil', teksIn('hAlasan', '', d.alasan, 'Tulis alasan selisih hasil...')) + '</div>');
};
function isiNeraca(b, d) {
  const n = neraca(b, d); if (!n || !n.terisi) return '';
  if (n.d <= 0.005 + 1e-7) return info('baik', 'beres', 'Berat cocok, ' + nf(n.k) + ' kg dari ' + nf(n.m) + ' kg');
  return b.p === 'POTONG' ? info('masalah', 'awas', '<b>Berat berbeda</b>Total hasil, retur, dan limbah (' + nf(n.k) + ' kg) berbeda ' + nf(n.d * 1000) + ' gram dari bahan (' + nf(n.m) + ' kg). Untuk proses Potong, selisih maksimal adalah 5 gram.') : info('', 'awas', 'Berat tercatat ' + nf(n.k) + ' kg dari ' + nf(n.m) + ' kg bahan. Periksa lagi bila tidak sesuai.');
}
const isiSelisih = (b, d) => { const s = selisihHasil(b, d), u = e(brg(b.k).s); return s ? 'Target ' + nf(b.j) + ' ' + u + ', hasil ' + nf(s.n) + ' ' + u + ', selisih ' + (s.p > 0 ? '+' : '') + nf(s.p) + '%' : ''; };
const hasilUbah = f => { const b = V().bch.find(x => x.id === S.par), d = drafHasil(b); f(d); simpanDraf(); el('neraca').innerHTML = isiNeraca(b, d); el('selisih').innerHTML = isiSelisih(b, d); bingkai(); };
INPUT.hJml = (v, i) => hasilUbah(d => { d.hasil[i].j = num(v); }); INPUT.hBrt = (v, i) => hasilUbah(d => { d.hasil[i].w = num(v); });
INPUT.hKd = (v, i) => { hasilUbah(d => { d.hasil[i].kd = v; }); gambar(); };
INPUT.hRetur = (v, k) => hasilUbah(d => { d.retur = d.retur.filter(x => x.k !== k); const n = num(v); if (n) d.retur.push({ k: k, j: n }); });
INPUT.hLimbah = v => hasilUbah(d => { d.limbah = num(v); }); INPUT.hAlasanLimbah = v => hasilUbah(d => { d.alasanLimbah = v; }); INPUT.hAlasan = v => hasilUbah(d => { d.alasan = v; });
AKSI.hapusHasil = i => { hasilUbah(d => { d.hasil.splice(Number(i), 1); }); gambar(); };
AKSI.pilihHasil = () => { const b = V().bch.find(x => x.id === S.par), d = drafHasil(b); pilihBarang('Tambah hasil', x => x.o && !d.hasil.some(h => h.k === x.k) && !b.b.some(h => h.k === x.k), x => { d.hasil.push({ k: x.k, j: null, w: null }); simpanDraf(); gambar(); }); };
BAWAH.batchhasil = id => {
  const b = V().bch.find(x => x.id === id); if (!b || b.kirim || b.s === 'DIAJUKAN') return '';
  const d = drafHasil(b), n = neraca(b, d), s = selisihHasil(b, d), pj = x => (x || '').trim().length > 2;
  const siap = d.hasil.every(x => x.j > 0 && (kg(brg(x.k).s, 1) !== null || x.w > 0 || (b.p !== 'POTONG' && d.hasil.length === 1))) && (!d.limbah || pj(d.alasanLimbah)) && (!s || !s.wajib || pj(d.alasan)) && (b.p !== 'POTONG' || (n && n.d <= 0.005 + 1e-7)) && d.retur.every(r => r.j <= (b.b.find(x => x.k === r.k) || {}).j);
  return tombol('Kirim ke admin gudang', 'kirimHasil', null, 'utama', !siap);
};
AKSI.kirimHasil = () => { const d = S.draf['hasil_' + S.par]; kirim('produksi.hasil', { id: S.par, hasil: d.hasil.map(x => ({ k: x.k, j: x.j, w: x.w || 0, kd: x.kd || '' })), retur: d.retur, limbah: d.limbah || 0, alasanLimbah: d.alasanLimbah, alasan: d.alasan }); delete S.draf['hasil_' + S.par]; simpanDraf(); ke('batch', null, 1); roti('Hasil dikirim ke admin gudang'); };

const rincianBatch = b => {
  const baris = l => l.map(x => '<div class="baris"><span>' + e(brg(x.k).n) + '</span><b>' + nf(x.j) + ' ' + e(brg(x.k).s) + (x.w && kg(brg(x.k).s, 1) === null ? ' (' + nf(x.w) + ' kg)' : '') + '</b></div>').join('');
  return '<div class="kartu"><h3>Bahan</h3>' + baris(b.b) + '</div>' + (b.hs.length ? '<div class="kartu"><h3>Hasil</h3>' + baris(b.hs) + (b.rt.length ? '<hr class="pisah"><b class="kecil redup">Retur bahan</b>' + baris(b.rt) : '') + (b.lb ? '<hr class="pisah"><div class="baris"><span>Limbah<br><span class="kecil redup">' + e(b.lb.a) + '</span></span><b>' + nf(b.lb.j) + ' kg</b></div>' : '') + '</div>' : '') + (b.a ? '<div class="kartu"><h3>Alasan selisih</h3><p>' + e(b.a) + '</p></div>' : '');
};
JUDUL.batchlihat = id => { const b = cariId(V().bch, id); return [b ? nomor(b.id) : 'Batch', b ? (b.v === 'SELESAI' ? lencana('Dikonfirmasi', 'lembut') : lBatch(b)) : '']; };
HAL.batchlihat = id => {
  const b = cariId(V().bch, id); if (!b) return isi(kosong('batch', 'Batch tidak ditemukan.', tombol('Kembali', 'mundur', null, 'pas')));
  if (b.v === 'SELESAI') { const h = b.hs.map(x => nf(x.j) + ' ' + brg(x.k).s + (x.w && kg(brg(x.k).s, 1) === null ? ' (' + nf(x.w) + ' kg)' : '') + ' ' + brg(x.k).n).join(', '); return isi(urutan(3) + '<div class="kartu kosong" style="margin:0"><span class="bulat">' + ik('beres') + '</span><div><h3>Batch dikonfirmasi</h3><p class="redup" style="margin-top:6px">Hasil produksi ' + e(h) + ' telah dicatat ke stok Olahan.</p></div><hr class="pisah"><p class="kecil redup">Dikonfirmasi oleh: <b style="color:var(--teks)">' + e(b.c) + '</b> · ' + tgl(b.z) + '</p>' + tombol('Kembali ke Batch saya', 'menu', 'batch') + '</div>' + rincianBatch(b)); }
  return isi(urutan(b.h === 'BAHAN' ? 0 : 1) + info('tunggu', 'jam', b.kirim ? 'Sedang dikirim ke admin gudang.' : (b.h === 'BAHAN' ? 'Bahan' : 'Hasil') + ' menunggu konfirmasi admin gudang.') + '<div class="kartu"><h3>' + e(brg(b.k).n) + '</h3><span class="redup">' + e(batchTeks(b)) + '</span></div>' + rincianBatch(b));
};

/* ---------- Tim produksi: belanja ---------- */
const drafBelanja = () => { const d = S.draf.belanja || (S.draf.belanja = { k: '', j: null, batch: '', catatan: '' }); if (!d.tanggal || d.tanggal < hari()) d.tanggal = hari(lewatBatas() ? 1 : 0); return d; };
HAL.belanja = () => {
  const d = drafBelanja(), b = d.k && brg(d.k), aktif = V().bch.filter(x => x.v !== 'SELESAI' && x.id[0] !== '~'), l = V().blj.slice(0, 15);
  return isi(kepala('Belanja') + kartuGagal() + bannerBatas(d.tanggal) + '<div class="kartu form"><div class="bidang"><span>Dibutuhkan tanggal</span>' + tglIn('tglBelanja', d.tanggal) + '</div><div class="bidang"><span>Barang</span><button class="masuk" data-a="pilihBelanja"><span style="flex:1">' + (b ? e(b.n) + ' (' + e(b.k) + ')' : '<span class="redup">Pilih barang yang dibelanjakan</span>') + '</span>' + ik('buka') + '</button></div>' + bidang('Jumlah', angkaIn('jBelanja', '', d.j, b ? b.s : '')) +
    bidang('Batch produksi', pilihIn('batchBelanja', '', d.batch, [['', 'Belum untuk batch tertentu']].concat(aktif.map(x => [x.id, x.id + ' · ' + brg(x.k).n])))) + bidang('Catatan', teksIn('catBelanja', '', d.catatan, 'Tambahkan catatan untuk petugas belanja...', 1)) + '</div>' +
    (l.length ? '<h3 style="margin-top:12px">Permintaan terakhir</h3><div class="daftar">' + l.map(x => '<div class="kartu rapat"><div class="baris"><b>' + e(brg(x.k).n) + ' · ' + nf(x.j) + ' ' + e(brg(x.k).s) + '</b>' + lSt(x.s) + '</div><div class="baris"><span class="kecil redup">' + tgl(x.t) + ' · ' + e(x.u) + ekor(x) + '</span>' + (x.s === 'DIMINTA' && !x.kirim ? '<button class="tombol pas" data-a="batalBelanja" data-x="' + e(x.id) + '">Batalkan</button>' : '') + '</div></div>').join('') + '</div>' : ''));
};
INPUT.tglBelanja = v => { if (v) { drafBelanja().tanggal = v; simpanDraf(); gambar(); } }; INPUT.jBelanja = v => { drafBelanja().j = num(v); simpanDraf(); bingkai(); }; INPUT.batchBelanja = v => { drafBelanja().batch = v; simpanDraf(); }; INPUT.catBelanja = v => { drafBelanja().catatan = v; simpanDraf(); };
AKSI.pilihBelanja = () => pilihBarang('Pilih barang', b => b.l, b => { drafBelanja().k = b.k; simpanDraf(); gambar(); }, 1);
BAWAH.belanja = () => { const d = drafBelanja(); return tombol('Kirim permintaan belanja', 'kirimBelanja', null, 'utama', !d.k || !(d.j > 0) || tutupBelanja(d.tanggal)); };
AKSI.kirimBelanja = () => { const d = drafBelanja(); kirim('belanja.minta', { tanggal: d.tanggal, k: d.k, j: d.j, batch: d.batch, catatan: d.catatan }); S.draf.belanja = { k: '', j: null, batch: d.batch, catatan: '', tanggal: d.tanggal }; simpanDraf(); gambar(); roti('Masuk ke daftar belanja'); };
AKSI.batalBelanja = id => { kirim('belanja.batal', { id: id }); gambar(); };

/* ---------- Stok ---------- */
const stStok = b => b.q <= 0 ? lencana('Habis', 'masalah') : b.m > 0 && b.q <= b.m ? lencana('Menipis', 'tunggu') : lencana('Tersedia', 'lembut');
HAL.stok = () => isi(kepala('Stok', lencana(labelUser(), 'lembut')) + segmen('tabStok', S.ui.tabStok || 'bahan', [['bahan', 'Bahan'], ['olahan', 'Olahan']]) + cariIn('cariStok', S.ui.cari) + '<div class="daftar" id="daftar">' + daftarStok() + '</div>', 'lebar');
function daftarStok() {
  const o = S.ui.tabStok === 'olahan', q = (S.ui.cari || '').trim().toLowerCase(), l = V().brg.filter(b => !!b.o === o && !(b.l && b.q <= 0) && cocok(b, q));
  return l.length ? l.map(b => '<div class="kartu rapat brg"><div class="baris"><div><div class="kecil redup">' + e(b.k) + (b.r ? ' · ' + e(b.r) : '') + '</div><h3>' + e(b.n) + '</h3>' + ('h' in b ? '<div class="kecil redup">' + (b.q > 0 && !b.h ? '<span style="color:var(--bahaya)">Harga pokok belum ada</span>' : rp(b.h) + ' / ' + e(b.s) + ' · ' + rp(b.v)) + '</div>' : '') + '</div><div class="kanan" style="display:flex;flex-direction:column;align-items:flex-end;gap:6px"><b>' + nf(b.q) + ' ' + e(b.s) + '</b>' + stStok(b) + '</div></div></div>').join('') : kosong('nihil', q ? 'Barang "' + e(S.ui.cari.trim()) + '" tidak ditemukan.' : 'Belum ada barang di daftar ini.', q ? tombol('Atur ulang pencarian', 'hapusCari', null, 'pas') : '');
}
AKSI.tabStok = x => { S.ui.tabStok = x; gambar(); }; INPUT.cariStok = v => { S.ui.cari = v; el('daftar').innerHTML = daftarStok(); tandaCari(v); };

/* ---------- Waste ---------- */
HAL.waste = () => {
  const kelola = saya().peran === 'admin' || saya().peran === 'pemilik', l = V().wst;
  return isi(kepala('Waste', tombol(ik('tambah') + 'Catat waste', 'ke', 'wastebaru', 'utama pas')) + kartuGagal() + '<div class="daftar">' + (l.length ? l.map(w => {
    const b = brg(w.k), bisa = kelola && w.s === 'MENUNGGU' && !w.saya && !w.kirim && (saya().peran === 'pemilik' || w.v <= V().set.batasWaste);
    return '<div class="kartu"><div class="baris"><h3>' + e(b.n) + '</h3>' + lSt(w.s) + '</div><b>' + nf(w.j) + ' ' + e(b.s) + ' · ' + e(w.p) + '</b><span class="redup">' + e(w.a) + '</span><div class="baris"><span class="kecil redup">' + tgl(w.t) + (kelola ? ' · ' + e(w.o) + ' · ' + rp(w.v) : '') + ekor(w) + '</span>' + (w.f ? '<button class="tombol pas" data-a="lihatFoto" data-x="' + e(w.f) + '">' + ik('lihat') + 'Foto</button>' : '') + '</div>' + (w.x ? info('masalah', 'awas', 'Alasan penolakan: ' + e(w.x)) : '') +
      (bisa ? '<div class="dua">' + tombol('Tolak', 'tolakWaste', w.id) + tombol('Setujui', 'setujuWaste', w.id, 'utama') + '</div>' : kelola && w.s === 'MENUNGGU' && !w.kirim ? '<span class="kecil redup">' + (w.saya ? 'Menunggu disetujui orang lain' : 'Menunggu persetujuan pemilik') + '</span>' : '') + '</div>';
  }).join('') : kosong('buang', 'Belum ada waste yang dicatat.')) + '</div>', kelola ? 'lebar' : '');
};
const SEBAB = { divisi: ['Terbuang di divisi'], produksi: ['Gagal produksi', 'Rusak di gudang'], admin: ['Rusak di gudang', 'Gagal produksi'] }; SEBAB.pemilik = SEBAB.admin;
const drafWaste = () => S.draf.waste || (S.draf.waste = { k: '', j: null, penyebab: SEBAB[saya().peran][0], alasan: '', batch: '', foto: '' });
JUDUL.wastebaru = () => ['Catat waste', saya().peran === 'divisi' ? lencana(saya().divisi, 'lembut') : ''];
HAL.wastebaru = () => {
  const d = drafWaste(), b = d.k && brg(d.k), sb = SEBAB[saya().peran], gp = d.penyebab === 'Gagal produksi';
  return isi('<div class="kartu form">' + (sb.length > 1 ? bidang('Penyebab', pilihIn('wSebab', '', d.penyebab, sb.map(x => [x, x]))) : '') + '<div class="bidang"><span>Barang</span><button class="masuk" data-a="pilihWaste"><span style="flex:1">' + (b ? e(b.n) + ' (' + e(b.k) + ')' : '<span class="redup">Pilih barang</span>') + '</span>' + ik('buka') + '</button></div>' + bidang('Jumlah', angkaIn('wJml', '', d.j, b ? b.s : '')) + (gp && V().bch.length ? bidang('Batch produksi (opsional)', pilihIn('wBatch', '', d.batch, [['', 'Tidak dipilih']].concat(V().bch.filter(x => x.id[0] !== '~').map(x => [x.id, x.id + ' · ' + brg(x.k).n])))) : '') + bidang('Alasan', teksIn('wAlasan', '', d.alasan, 'Contoh: layu di chiller', 1)) +
    '<div class="bidang"><span>Foto</span>' + (d.foto ? '<img class="foto" alt="Foto waste" src="' + d.foto + '">' : '') + '<label class="tombol" style="position:relative">' + ik('kamera') + (d.foto ? 'Ganti foto' : 'Ambil atau pilih foto') + '<input type="file" accept="image/*" data-i="wFoto" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label></div></div>' + (saya().peran === 'divisi' ? info('', 'awas', 'Barang ini sudah menjadi biaya divisi, jadi stok gudang tidak berubah.') : info('', 'awas', 'Stok baru berkurang setelah waste disetujui.')));
};
INPUT.wSebab = v => { const d = drafWaste(); d.penyebab = v; if (v === 'Gagal produksi' && d.k && !brg(d.k).o) d.k = ''; simpanDraf(); document.activeElement.blur(); gambar(); }; INPUT.wJml = v => { drafWaste().j = num(v); simpanDraf(); bingkai(); }; INPUT.wAlasan = v => { drafWaste().alasan = v; simpanDraf(); bingkai(); }; INPUT.wBatch = v => { drafWaste().batch = v; simpanDraf(); };
AKSI.pilihWaste = () => { const d = drafWaste(), dv = saya().peran === 'divisi'; pilihBarang('Pilih barang', b => dv || (b.b > 0 && (d.penyebab !== 'Gagal produksi' || b.o)), b => { d.k = b.k; simpanDraf(); gambar(); }); };
INPUT.wFoto = (v, x, t) => {
  const f = t.files[0]; if (!f) return;
  const u = URL.createObjectURL(f), g = new Image();
  g.onload = () => { const s = Math.min(1, 1100 / Math.max(g.width, g.height)), c = document.createElement('canvas'); c.width = Math.round(g.width * s); c.height = Math.round(g.height * s); c.getContext('2d').drawImage(g, 0, 0, c.width, c.height); URL.revokeObjectURL(u); drafWaste().foto = c.toDataURL('image/jpeg', .68); simpanDraf(); if (S.hal === 'wastebaru') gambar(); };
  g.onerror = () => { URL.revokeObjectURL(u); roti('Foto tidak dapat dibuka. Pilih foto lain.', 1); }; g.src = u;
};
BAWAH.wastebaru = () => { const d = drafWaste(), b = d.k && brg(d.k); return tombol('Kirim waste', 'kirimWaste', null, 'utama', !b || !(d.j > 0) || (saya().peran !== 'divisi' && d.j > b.b) || (d.alasan || '').trim().length < 3 || !d.foto); };
AKSI.kirimWaste = () => { const d = drafWaste(); kirim('waste.catat', { k: d.k, j: d.j, penyebab: d.penyebab, alasan: d.alasan, batch: d.penyebab === 'Gagal produksi' ? d.batch : '', foto: d.foto }); delete S.draf.waste; simpanDraf(); ke('waste', null, 1); roti('Waste dicatat, menunggu persetujuan'); };
AKSI.tolakWaste = id => tanyaAlasan('Tolak waste', a => { kirim('waste.tolak', { id: id, alasan: a }); gambar(); });
const fotoMemo = {};
AKSI.lihatFoto = id => {
  const t = h => dialog('Foto bukti', h), g = s => '<img class="foto" style="max-height:70dvh;object-fit:contain" alt="Foto bukti" src="' + s + '">';
  if (fotoMemo[id]) return t(g(fotoMemo[id]));
  t('<div class="foto" style="height:220px;display:grid;place-items:center">Memuat foto…</div>');
  api('lampiran.lihat', { id: id }).then(r => { if (r.ok) fotoMemo[id] = r.foto; if (el('dialog').open) t(r.ok ? g(r.foto) : '<p>' + e(r.pesan) + '</p>'); }, () => { if (el('dialog').open) t('<p>Foto belum bisa dimuat. Periksa koneksi lalu coba lagi.</p>'); });
};

/* ---------- Akun dan pengguna ---------- */
HAL.akun = () => { const u = saya(), m = (i, t, a, x) => '<button class="menu" data-a="' + a + '" ' + (x || '') + '>' + ik(i) + '<span>' + t + '</span>' + (a === 'tema' ? '<i class="saklar"></i>' : ik('lanjut')) + '</button>'; return isi(kepala('Akun') + '<div class="kartu"><h3>' + e(u.nama) + '</h3><span class="redup">' + e(u.username) + '</span><div>' + lencana(PERAN[u.peran] + (u.divisi ? ' · ' + u.divisi : ''), 'lembut') + '</div></div><div class="kartu" style="gap:0">' + '' + m('pin', 'Ganti PIN', 'ke', 'data-x="gantipin"') + '<hr class="pisah">' + m('gelap', 'Mode gelap', 'tema', 'role="switch" aria-checked="' + (document.documentElement.dataset.tema === 'gelap') + '"') + '<hr class="pisah">' + m('muat', 'Perbarui data', 'perbarui') + '</div>' + (S.antre.length ? info('tunggu', 'jam', S.antre.length + ' kiriman sedang diproses.') : '') + tombol(ik('keluar') + 'Keluar', 'keluar', null, 'bahaya')); };
AKSI.tema = () => { const g = document.documentElement.dataset.tema !== 'gelap'; document.documentElement.dataset.tema = g ? 'gelap' : ''; LS.tulis('tema', g ? 'gelap' : ''); gambar(); };
AKSI.perbarui = () => { S.versi = null; roti('Memperbarui data…'); sinkron().then(() => { if (!S.lepas && saya()) roti('Data sudah terbaru'); }); };
AKSI.keluar = () => { if (S.antre.length) return dialog('Kiriman belum selesai', '<p>' + S.antre.length + ' kiriman masih diproses. Bila keluar sekarang, kiriman dilanjutkan saat Anda masuk lagi di perangkat ini.</p>' + tombol('Tunggu dulu', 'tutupDialog', null, 'utama') + tombol('Tetap keluar', 'keluarPasti', null, 'bahaya')); AKSI.keluarPasti(); };
AKSI.keluarPasti = () => { tutupDialog(); el('roti').replaceChildren(); simpanSekarang(); api('keluar').catch(() => {}); S.token = null; LS.hapus('sesi'); LS.hapus('data'); LS.hapus(kunciPribadi('lap')); S.data = null; tampak = null; S.antre = []; S.gagal = []; S.draf = {}; S.ui = {}; S.lap = {}; S.am = {}; for (const k in fotoMemo) delete fotoMemo[k]; ke('masuk', null, 1); };
INPUT.fu = (v, k) => { S.ui.fu[k] = k === 'aktif' ? v === '1' : v; if (k === 'peran') el('fuDiv').hidden = v !== 'divisi'; };
function langsungKirim(aksi, data, t) {
  t.disabled = true; const awal = t.textContent; t.textContent = 'Menyimpan…';
  const pes = p => { t.disabled = false; t.textContent = awal; const w = el('fuPesan'); if (w) w.innerHTML = '<span class="pesan">' + ik('salah') + e(p) + '</span>'; };
  api(aksi, data, idBaru()).then(r => { if (!r.ok) return r.kode === 'SESI' ? sesiHabis(r.pesan) : pes(r.pesan); tutupDialog(); terima(r); if (r.pinBaru) dialog('PIN awal', '<p>Berikan PIN ini kepada pengguna. PIN hanya tampil sekali dan wajib diganti saat masuk pertama.</p><div class="pinbesar">' + e(r.pinBaru) + '</div>' + tombol('Sudah dicatat', 'tutupDialog', null, 'utama')); else roti('Tersimpan'); }, () => pes('Tidak dapat terhubung. Muat ulang daftar sebelum mencoba lagi.'));
}
AKSI.simpanUser = (x, t) => S.ui.fu.pin && !/^\d{6}$/.test(S.ui.fu.pin) ? (el('fuPesan').innerHTML = '<span class="pesan">' + ik('salah') + 'PIN awal harus 6 angka.</span>') : langsungKirim('pengguna.simpan', S.ui.fu, t); AKSI.resetPin = (id, t) => langsungKirim('pengguna.resetPin', { id: id }, t);

/* ---------- Dialog bersama ---------- */
let pilihState = null;
function pilihBarang(judul, saring, pakai, baru) { pilihState = { l: V().brg.filter(saring), pakai: pakai, baru: baru, q: '' }; dialog(judul, '<div class="masuk" style="flex:none">' + ik('cari') + '<input type="text" autocomplete="off" data-i="cariPilih" placeholder="Cari nama atau kode barang..." aria-label="Cari barang"></div><div id="pilihDaftar">' + isiPilih('') + '</div>'); }
const isiPilih = q => { const l = pilihState.l.filter(b => cocok(b, q)), t = pilihState.baru && !(q && V().brg.some(b => b.n.toLowerCase() === q)) ? '<div style="padding:12px 0">' + tombol(ik('tambah') + (q ? 'Tambah "' + e(q) + '" sebagai barang belanja' : 'Barang belanja baru'), 'pilihBaru') + '</div>' : ''; return isiPilihL(l) + t; };
AKSI.pilihBaru = () => { const p = pilihState; barangBaru(p.q, b => p.pakai(b)); };
const SATUAN_SEGAR = ['kg', 'gram', 'ikat', 'pcs', 'buah', 'butir', 'pak', 'papan', 'sisir', 'liter'];
function barangBaru(nama, f, jumlah) {
  S.ui.bb = { nama: nama, satuan: 'kg', j: null, f: f, jumlah: jumlah };
  dialog('Barang belanja baru', '<p class="redup">Untuk sayur, buah, dan bahan segar yang dibeli harian. Cukup didaftarkan sekali, lain kali tinggal dicari.</p>' + bidang('Nama barang', teksIn('bb', 'nama', nama, 'Contoh: Kangkung')) + bidang('Satuan', pilihIn('bb', 'satuan', 'kg', SATUAN_SEGAR.map(x => [x, x]))) + (jumlah ? bidang('Jumlah', angkaIn('bbJ', '', null, '')) : '') + tempatPesan + tombol('Tambahkan', 'bbSimpan', null, 'utama'));
}
INPUT.bb = (v, k) => { S.ui.bb[k] = v; }; INPUT.bbJ = v => { S.ui.bb.j = num(v); };
AKSI.bbSimpan = (x, t) => { const f = S.ui.bb; if (f.nama.trim().length < 2) return pesanD('Isi nama barang.'); if (f.jumlah && !(f.j > 0)) return pesanD('Isi jumlahnya.'); simpan('barang.belanja', { item: [{ nama: f.nama.trim(), satuan: f.satuan }] }, t, r => f.f(brg(r.barang[0]), f.j)); };
const isiPilihL = l => { return l.length ? l.map(b => '<button class="pilih" data-a="pakai" data-x="' + e(b.k) + '"><span><b>' + e(b.n) + '</b><br><span class="kecil redup">' + e(b.k) + '</span></span><span class="kecil redup">' + (b.l ? 'Dibelanjakan' : nf(b.b) + ' ' + e(b.s)) + '</span></button>').join('') : '<p class="redup tengah" style="padding:24px 0">Barang tidak ditemukan.</p>'; };
INPUT.cariPilih = v => { pilihState.q = v.trim(); el('pilihDaftar').innerHTML = isiPilih(v.trim().toLowerCase()); };
AKSI.pakai = k => { const p = pilihState.pakai; tutupDialog(); p(brg(k)); };
let alasanFn = null;
function tanyaAlasan(judul, f, contoh, min) { alasanFn = f; alasanMin = min || 3; dialog(judul, bidang('Alasan (wajib)', '<div class="masuk"><textarea id="fAlasan" rows="3" maxlength="300" placeholder="' + e(contoh || 'Tulis alasannya supaya peminta tahu') + '"></textarea></div>') + tempatPesan + '<div class="aksi">' + tombol('Batal', 'tutupDialog') + tombol(judul, 'alasanOk', null, /Tolak|Lepas/.test(judul) ? 'merah' : 'utama') + '</div>'); el('fAlasan').focus(); }
let alasanMin = 3;
AKSI.alasanOk = (x, t) => { const a = el('fAlasan').value.trim(); if (a.length < alasanMin) return pesanD(alasanMin > 3 ? 'Tulis alasan minimal ' + alasanMin + ' huruf.' : 'Isi alasan terlebih dahulu.'); if (alasanFn.length > 1) return alasanFn(a, t); tutupDialog(); alasanFn(a); };

/* ---------- Pemberitahuan ---------- */
function notif() {
  const v = V(), p = saya().peran, l = []; if (!v || !v.prm) return l;
  const kelola = menuSamping();
  if (kelola) {
    v.prm.filter(x => x.g === 'DIAJUKAN' && !x.kirim).forEach(x => l.push({ id: x.id, s: 'baru', t: 'Permintaan baru dari ' + x.d, d: x.id, h: 'proses' }));
    v.bch.filter(x => x.s === 'DIAJUKAN' && !x.kirim).forEach(x => l.push({ id: x.id, s: x.h, t: (x.h === 'BAHAN' ? 'Bahan' : 'Hasil') + ' batch menunggu konfirmasi', d: x.id + ' · ' + brg(x.k).n, h: 'cek' }));
    v.wst.filter(x => x.s === 'MENUNGGU' && !x.saya && !x.kirim).forEach(x => l.push({ id: x.id, s: 'baru', t: 'Waste menunggu persetujuan', d: brg(x.k).n + ' · ' + nf(x.j) + ' ' + brg(x.k).s, h: 'waste', m: 1 }));
    v.nota.filter(x => x.s === 'DIBELI' && !x.kirim).forEach(x => l.push({ id: x.id, s: 'timbang', t: 'Barang menunggu ditimbang', d: x.n + ' · ' + x.i.length + ' barang', h: 'masukbrg', m: 1 }));
    if (p === 'pemilik') v.aju.filter(x => x.p === 'OWNER' && ajuBuka(x)).forEach(x => l.push({ id: x.id, s: x.s, t: 'Pengajuan perlu dibayar', d: x.id + ' · ' + rp(x.tot - x.d), h: 'tagihan', m: 1 }));
    if (p === 'pemilik' || v.set.delegasi) Object.keys(opnTunggu()).forEach(x => l.push({ id: x, s: 'opname', t: 'Koreksi opname menunggu persetujuan', d: x, h: 'persetujuan', m: 1 }));
    if (p === 'admin') v.aju.filter(x => x.s === 'DIKEMBALIKAN').forEach(x => l.push({ id: x.id, s: x.s, t: 'Pengajuan dikembalikan', d: x.id + (x.c ? ' · ' + x.c : ''), h: 'tagihan', m: 1 }));
  } else if (p === 'finance') {
    (v.set.pdt || []).forEach(t => l.push({ id: 'PDT' + t, s: 'kosong', t: 'Pendapatan belum diisi', d: tgl(t), h: 'pendapatan', m: 1 }));
    v.uang.filter(x => x.s === 'DILAPORKAN').forEach(x => l.push({ id: x.id, s: x.s, t: 'Sisa uang belanja dilaporkan', d: x.o + ' · ' + rp(x.l), h: 'uang', m: 1 }));
    v.aju.filter(x => x.p === 'FINANCE' && ajuBuka(x)).forEach(x => l.push({ id: x.id, s: x.s, t: 'Pengajuan perlu dibayar', d: x.id + ' · ' + rp(x.tot - x.d), h: 'tagihan', m: 1 }));
    v.vnd.filter(x => x.sr === 'MENUNGGU').forEach(x => l.push({ id: x.id, s: x.rk, t: 'Rekening perlu diverifikasi', d: x.n, h: 'tagihan', m: 1 }));
  } else if (p === 'belanja') {
    v.uang.filter(x => x.s === 'DISERAHKAN').forEach(x => l.push({ id: x.id, s: x.s, t: 'Uang belanja diserahkan', d: rp(x.j) + ' dari ' + x.g, h: 'uangsaya', m: 1 }));
    v.nota.filter(x => x.s === 'SELISIH').forEach(x => l.push({ id: x.id, s: x.s, t: 'Nota ditandai selisih', d: x.n, h: 'notasaya', m: 1 }));
  } else {
    v.prm.filter(x => !/^(DIAJUKAN|DIMINTA)$/.test(x.s) && !x.kirim).forEach(x => l.push({ id: x.id, s: x.s, t: 'Permintaan ' + (STATUS[x.s] || [x.s])[0].toLowerCase(), d: x.id, h: 'prm' }));
    v.bch.filter(x => x.s !== 'DIAJUKAN' && !x.kirim).forEach(x => l.push({ id: x.id, s: x.h + x.s, t: (x.h === 'BAHAN' ? 'Bahan' : 'Hasil') + ' batch ' + (x.s === 'DITOLAK' ? 'ditolak' : 'dikonfirmasi'), d: x.id + ' · ' + brg(x.k).n, h: x.s === 'DITOLAK' ? 'batch' : batchKe(x), m: x.s === 'DITOLAK' }));
    v.wst.filter(x => x.s !== 'MENUNGGU' && !x.kirim).forEach(x => l.push({ id: x.id, s: x.s, t: 'Waste ' + (STATUS[x.s] || [x.s])[0].toLowerCase(), d: brg(x.k).n, h: 'waste', m: 1 }));
  }
  const k = kunciPribadi('lihat'); if (!S.lihat || S.lihat._u !== saya().id) { S.lihat = LS.baca(k, null) || Object.assign({ _u: saya().id }, kelola || p === 'finance' || p === 'belanja' ? {} : Object.fromEntries(l.map(n => [n.id, n.s]))); S.lihat._u = saya().id; LS.tulis(k, S.lihat); }
  l.forEach(n => { n.baru = S.lihat[n.id] !== n.s; }); return l;
}
AKSI.notif = () => {
  const l = notif(); dialog('Pemberitahuan', l.length ? l.sort((a, b) => b.baru - a.baru).slice(0, 20).map(n => '<button class="pilih" data-a="bukaNotif" data-x="' + e(n.h) + '" data-p="' + (n.m ? '' : e(n.id)) + '"><span><b>' + e(n.t) + '</b><br><span class="kecil redup">' + e(n.d) + '</span></span>' + (n.baru ? lencana('Baru', 'tunggu') : ik('lanjut')) + '</button>').join('') : '<p class="redup tengah" style="padding:24px 0">Belum ada pemberitahuan.</p>');
  S.lihat = { _u: saya().id }; l.forEach(n => { S.lihat[n.id] = n.s; }); LS.tulis(kunciPribadi('lihat'), S.lihat); bingkai();
};
AKSI.bukaNotif = (h, t) => { tutupDialog(); if (h !== S.hal || t.dataset.p !== S.par) ke(h, t.dataset.p || null, !t.dataset.p); };

AKSI.bukaMenu = () => { const d = el('dialog'); d.className = 'samping'; d.innerHTML = S.isiMenu; if (!d.open) d.showModal(); };

/* ============================================================
 * BAGIAN UMUM UNTUK ADMIN, PEMILIK, FINANCE, DAN PETUGAS BELANJA
 * ============================================================ */
const luas = () => matchMedia('(min-width:1024px)').matches;
const kelola = () => saya().peran === 'admin' || saya().peran === 'pemilik';
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const geser = (t, n) => { const d = new Date(t + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const periodeDari = t => { let y = +t.slice(0, 4), m = +t.slice(5, 7); if (+t.slice(8, 10) >= 30 && ++m > 12) { m = 1; y++; } return y + '-' + String(m).padStart(2, '0'); };
const geserP = (p, n) => { const t = +p.slice(0, 4) * 12 + +p.slice(5, 7) - 1 + n; return Math.floor(t / 12) + '-' + String(t % 12 + 1).padStart(2, '0'); };
const akhirP = p => p + '-' + Math.min(29, new Date(Date.UTC(+p.slice(0, 4), +p.slice(5, 7), 0)).getUTCDate());
const awalP = p => geser(akhirP(geserP(p, -1)), 1);
const namaP = p => BULAN[+p.slice(5, 7) - 1] + ' ' + p.slice(0, 4);
const jt = n => n >= 1e6 ? fNum.format(Math.round(n / 1e4) / 100) + ' jt' : n >= 1000 ? fRp.format(n / 1000) + ' rb' : fRp.format(n);
const lDd = p => p.dd ? lencana('Dadakan', 'tunggu') : '';
const jml = (l, f) => l.reduce((a, x) => a + f(x), 0);
const vendor = id => V().vnd.find(v => v.id === id) || { n: '', rk: '', bk: '', pr: '', sr: '' };
const katNama = c => V().set.kat[c] || c;
const digit = s => { const d = String(s).replace(/\D/g, ''); return d ? Number(d) : null; };
const lepasFokus = () => { if (document.activeElement) document.activeElement.blur(); };
Object.assign(STATUS, { TUTUP: ['Terkunci', 'lembut'], 'DIBUKA ULANG': ['Dibuka ulang', 'tunggu'], SELISIH: ['Selisih', 'masalah'], COCOK: ['Cocok', 'baik'], DITERIMA: ['Diterima', 'lembut'], DILAPORKAN: ['Dilaporkan', 'tunggu'], SELESAI: ['Selesai', 'baik'], LUNAS: ['Lunas', 'baik'], BELUM: ['Belum dibayar', 'masalah'], SEBAGIAN: ['Dibayar sebagian', 'tunggu'], 'DIBAYAR SEBAGIAN': ['Dibayar sebagian', 'tunggu'], DIKEMBALIKAN: ['Dikembalikan', 'masalah'], TERVERIFIKASI: ['Terverifikasi', 'baik'], SESUAI: ['Sesuai', 'baik'] });

const garisTab = (a, v, ops, p) => '<div class="gtab" role="tablist">' + ops.map(o => '<button role="tab" data-a="' + a + '" data-x="' + o[0] + '"' + (p ? ' data-p="' + e(p) + '"' : '') + ' aria-selected="' + (o[0] === v) + '">' + e(o[1]) + (o[2] ? '<span class="hit">' + o[2] + '</span>' : '') + '</button>').join('') + '</div>';
/** Tabel di laptop, kartu di HP. Kolom diawali ">" rata kanan. Baris: {c:[...], a, x, p, pilih}. */
function tabel(kol, baris, o) {
  const label = k => k.replace('>', ''), kelas = k => k[0] === '>' ? ' class="r"' : '';
  const sel = c => c.map((v, i) => '<td' + kelas(kol[i]) + ' data-l="' + e(label(kol[i])) + '">' + v + '</td>').join('');
  const W = { k: 'background:var(--tunggu)', m: 'color:var(--bahaya)' }, tr = r => '<tr' + (W[r.w] ? ' style="' + W[r.w] + '"' : '') + (r.a ? ' tabindex="0" role="button" data-a="' + r.a + '" data-x="' + e(r.x) + '"' + (r.p ? ' data-p="' + e(r.p) + '"' : '') : '') + (r.pilih ? ' class="pil"' : '') + '>' + sel(r.c) + '</tr>';
  return '<div class="tbw"><table class="tb"><thead><tr>' + kol.map(k => '<th' + kelas(k) + '>' + e(label(k)) + '</th>').join('') + '</tr></thead><tbody>' + baris.map(tr).join('') + '</tbody>' + (o && o.kaki ? '<tfoot><tr>' + sel(o.kaki) + '</tr></tfoot>' : '') + '</table></div>';
}
const kpi = l => '<div class="kpi">' + l.map(k => '<div class="kartu' + (k.u ? ' gelap' : '') + '"><span class="redup">' + e(k.l) + '</span><b class="besar"' + (k.w ? ' style="color:var(--' + k.w + ')"' : '') + '>' + k.v + '</b>' + (k.s ? '<span class="kecil redup">' + k.s + '</span>' : '') + '</div>').join('') + '</div>';
const uangIn = (i, x, v, k, l) => '<div class="masuk ' + (k || '') + '"><span class="sat">Rp</span><input inputmode="numeric" autocomplete="off" data-rp data-i="' + i + '" data-x="' + e(x) + '" value="' + (v === null || v === undefined || v === '' ? '' : fRp.format(v)) + '" placeholder="0"' + (l ? ' aria-label="' + e(l) + '"' : '') + '></div>';
const fotoIn = (i, foto, t) => (foto ? '<img class="foto" alt="Foto terpilih" src="' + foto + '">' : '') + '<label class="unggah' + (foto ? ' ada' : '') + '">' + ik('kamera') + '<b>' + (foto ? 'Ganti foto' : t) + '</b><input type="file" accept="image/*" data-i="' + i + '"></label>';
const tglSel = (i, x, v, kosongT, o) => '<label class="masuk tgl"><span class="k' + (v ? '' : ' redup') + '">' + (v ? tgl(v) : kosongT || 'Pilih tanggal') + '</span>' + ik('tanggal') + '<input type="date" aria-label="' + e((o && o.l) || kosongT || 'Tanggal') + '" data-i="' + i + '" data-x="' + e(x) + '" value="' + (v || '') + '"' + (o && o.min ? ' min="' + o.min + '"' : '') + (o && o.max ? ' max="' + o.max + '"' : '') + '></label>';
const br = (a, b) => '<div class="baris"><span class="redup">' + a + '</span><b class="kanan">' + b + '</b></div>';
const dl = (a, b) => '<div><span class="redup">' + a + '</span><br><b>' + b + '</b></div>';
const penjualIn = (i, v) => '<div class="masuk"><input list="dlVendor" autocomplete="off" maxlength="80" data-i="' + i + '" data-x="" value="' + e(v || '') + '" placeholder="Contoh: Pasar Induk - Pak Slamet"></div><datalist id="dlVendor">' + V().vnd.filter(v2 => v2.a !== 0).map(v2 => '<option value="' + e(v2.n) + '">').join('') + '</datalist>';
const cariDi = (i, t) => cariIn(i, S.ui.cari).replace('Cari nama atau kode barang...', t);
const bar = p => '<div class="bar"><i style="width:' + Math.min(100, Math.max(0, p)) + '%"></i></div>';
const aksi = (...t) => '<div class="aksi">' + t.filter(Boolean).join('') + '</div>';

/** Panel rincian: laci kanan di laptop, lembar bawah di HP. */
function laci(judul, h, kaki, sub) {
  const d = el('dialog');
  d.innerHTML = '<div class="dk"><div style="flex:1;min-width:0"><h2>' + e(judul) + '</h2>' + (sub ? '<div class="kecil redup">' + sub + '</div>' : '') + '</div><button class="ikon" data-a="tutupDialog" aria-label="Tutup">' + ik('tutup') + '</button></div><div class="di">' + h + '</div>' + (kaki ? '<div class="dkaki">' + kaki + '</div>' : '');
  d.className = 'laci'; S.laciUlang = null; if (!d.open) d.showModal(); d.querySelector('.di').scrollTop = 0;
}
const tempatPesan = '<div class="dPesan" role="alert"></div>';
/** Pesan kesalahan: di dialog yang terbuka, di halaman, atau sebagai pemberitahuan. */
function pesanD(p) {
  const w = (el('dialog').open && el('dialog').querySelector('.dPesan')) || el('layar').querySelector('.dPesan');
  if (!w) { if (p) roti(p, 1); return; }
  w.innerHTML = p ? '<span class="pesan">' + ik('salah') + e(p) + '</span>' : ''; if (p) w.scrollIntoView({ block: 'nearest' });
}
/** Simpan yang jawabannya perlu ditunggu. Nomor kiriman tetap sama bila dicoba lagi setelah koneksi putus. */
function simpan(nama, data, t, sukses, khusus) {
  if (S.simpanJalan) return;
  S.simpanJalan = true; const awal = t.innerHTML, k = nama + JSON.stringify(data); t.disabled = true; t.textContent = 'Menyimpan…'; pesanD('');
  if (!S.ridS || S.ridS.k !== k) S.ridS = { k: k, id: idBaru() };
  const pulih = () => { S.simpanJalan = false; t.disabled = false; t.innerHTML = awal; };
  api(nama, data, S.ridS.id).then(r => {
    pulih();
    if (!r.ok) {
      if (r.kode !== 'SIBUK' && r.kode !== 'SERVER') S.ridS = null;
      if (r.kode === 'SESI') return sesiHabis(r.pesan);
      if (khusus && khusus[r.kode]) return khusus[r.kode](r);
      if (r.kode === 'BERUBAH') { S.versi = null; sinkron(); }
      return pesanD(r.pesan);
    }
    S.ridS = null; if (el('dialog').open && el('dialog').contains(t)) tutupDialog();
    terima(r); if (typeof sukses === 'function') sukses(r); else if (sukses) roti(sukses);
  }, () => { pulih(); pesanD('Tidak dapat terhubung. Isian Anda masih ada, coba simpan lagi.'); });
}
function tanya(judul, isiT, ya, f, tidak, merah) { S.ui.lanjut = f; dialog(judul, '<p class="redup">' + isiT + '</p>' + tempatPesan + aksi(tombol(tidak || 'Batal', 'tutupDialog'), tombol(ya, 'lanjut', null, merah ? 'merah' : 'utama'))); }
/** Fungsi berparameter tombol menyimpan sendiri dan menutup dialog setelah berhasil. */
AKSI.lanjut = (x, t) => { const f = S.ui.lanjut; if (f.length) return f(t); tutupDialog(); f(); };
function bacaFoto(t, f) {
  const x = t.files[0]; if (!x) return; const u = URL.createObjectURL(x), g = new Image();
  g.onload = () => { const s = Math.min(1, 1100 / Math.max(g.width, g.height)), c = document.createElement('canvas'); c.width = Math.round(g.width * s); c.height = Math.round(g.height * s); c.getContext('2d').drawImage(g, 0, 0, c.width, c.height); URL.revokeObjectURL(u); f(c.toDataURL('image/jpeg', .68)); };
  g.onerror = () => { URL.revokeObjectURL(u); roti('Foto tidak dapat dibuka. Pilih foto JPG atau PNG.', 1); }; g.src = u;
}
/** Foto rincian dimuat menyusul supaya halaman tetap langsung tampil. */
const kotakFoto = (id, k) => fotoMemo[id] && fotoMemo[id] !== 1 ? '<img class="foto ' + k + '" alt="Foto bukti" data-a="lihatFoto" data-x="' + e(id) + '" src="' + fotoMemo[id] + '">' : '<div class="foto tungguF ' + k + '" data-foto="' + e(id) + '">Memuat foto…</div>';
function muatFoto() {
  document.querySelectorAll('[data-foto]').forEach(x => {
    const id = x.dataset.foto, k = x.className.replace('tungguF', ''); if (fotoMemo[id] === 1) return; fotoMemo[id] = 1;
    const cari = () => document.querySelectorAll('[data-foto="' + CSS.escape(id) + '"]');
    api('lampiran.lihat', { id: id }).then(r => { if (r.ok) { fotoMemo[id] = r.foto; cari().forEach(y => { y.outerHTML = '<img class="' + k + '" alt="Foto bukti" data-a="lihatFoto" data-x="' + e(id) + '" src="' + r.foto + '">'; }); } else { delete fotoMemo[id]; cari().forEach(y => { y.textContent = r.pesan; }); } }, () => { delete fotoMemo[id]; cari().forEach(y => { y.textContent = 'Foto belum dapat dimuat.'; }); });
  });
}

/* ---------- Unduhan ---------- */
function unduh(nama, isiB) {
  const b = typeof isiB === 'string' ? Uint8Array.from(atob(isiB), c => c.charCodeAt(0)) : isiB, mime = /pdf$/.test(nama) ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
  const u = URL.createObjectURL(new Blob([b], { type: mime })), a = document.createElement('a'); a.href = u; a.download = nama; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000);
}
const CRCT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1; return n >>> 0; });
/** Excel dibuat di perangkat, jadi unduhan langsung jadi tanpa server. lembar = [[nama, baris[][]]] */
function excel(nama, lembar) {
  const P = 'http://schemas.openxmlformats.org/', T = 'application/vnd.openxmlformats-officedocument.spreadsheetml.', R = P + 'officeDocument/2006/relationships', H = '<' + '?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const K = i => { let s = ''; i++; while (i > 0) { s = String.fromCharCode(65 + (i - 1) % 26) + s; i = Math.floor((i - 1) / 26); } return s; };
  const f = [
    ['[Content_Types].xml', '<Types xmlns="' + P + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + T + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + T + 'styles+xml"/>' + lembar.map((l, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="' + T + 'worksheet+xml"/>').join('') + '</Types>'],
    ['_rels/.rels', '<Relationships xmlns="' + P + 'package/2006/relationships"><Relationship Id="rId1" Type="' + R + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<workbook xmlns="' + P + 'spreadsheetml/2006/main" xmlns:r="' + R + '"><sheets>' + lembar.map((l, i) => '<sheet name="' + e(l[0].replace(/[\\/?*[\]:]/g, ' ').slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<Relationships xmlns="' + P + 'package/2006/relationships">' + lembar.map((l, i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + R + '/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '<Relationship Id="rId99" Type="' + R + '/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<styleSheet xmlns="' + P + 'spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font><font><sz val="11"/><color rgb="FFC00000"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFFF00"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="7"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/><xf xfId="0" numFmtId="3" applyNumberFormat="1"/><xf xfId="0" fillId="2" applyFill="1"/><xf xfId="0" numFmtId="3" fillId="2" applyNumberFormat="1" applyFill="1"/><xf xfId="0" fontId="2" applyFont="1"/><xf xfId="0" numFmtId="3" fontId="2" applyNumberFormat="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>']
  ];
  const sel = (v, r, c, w) => typeof v === 'number' && isFinite(v) ? '<c r="' + K(c) + r + '" s="' + (w ? (w === 'k' ? 3 : 5) + (Math.abs(v) >= 1000 ? 1 : 0) : Math.abs(v) >= 1000 ? 2 : 0) + '"><v>' + v + '</v></c>' : '<c r="' + K(c) + r + '" t="inlineStr"' + (r > 1 ? (w ? ' s="' + (w === 'k' ? 3 : 5) + '"' : '') : ' s="1"') + '><is><t xml:space="preserve">' + e(v) + '</t></is></c>';
  lembar.forEach((l, i) => {
    const w = l[1][0].map((_, c) => Math.min(48, Math.max(10, ...l[1].slice(0, 200).map(r => String(r[c] === undefined ? '' : r[c]).length + 2))));
    f.push(['xl/worksheets/sheet' + (i + 1) + '.xml', '<worksheet xmlns="' + P + 'spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' + w.map((x, c) => '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + x + '" customWidth="1"/>').join('') + '</cols><sheetData>' + l[1].map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, c) => sel(v, ri + 1, c, l[2] && ri && l[2][ri - 1])).join('') + '</row>').join('') + '</sheetData></worksheet>']);
  });
  const E = new TextEncoder(), o = [], dir = [], w = (n, v) => Array.from({ length: n }, (_, i) => Math.floor(v / Math.pow(256, i)) & 255); let p = 0;
  f.forEach(x => {
    const n = E.encode(x[0]), b = E.encode(H + x[1]); let c = ~0; b.forEach(y => { c = CRCT[(c ^ y) & 255] ^ c >>> 8; });
    const h = [...w(2, 20), ...w(2, 2048), 0, 0, 0, 0, ...w(2, 23649), ...w(4, ~c >>> 0), ...w(4, b.length), ...w(4, b.length), ...w(2, n.length), 0, 0], k = Uint8Array.from([80, 75, 3, 4, ...h, ...n]);
    dir.push(80, 75, 1, 2, ...w(2, 20), ...h, ...w(10, 0), ...w(4, p), ...n); o.push(k, b); p += k.length + b.length;
  });
  const akhir = Uint8Array.from([...dir, 80, 75, 5, 6, 0, 0, 0, 0, ...w(2, f.length), ...w(2, f.length), ...w(4, dir.length), ...w(4, p), 0, 0]), z = new Uint8Array(p + akhir.length); let q = 0;
  o.concat([akhir]).forEach(x => { z.set(x, q); q += x.length; }); unduh(nama + '.xlsx', z);
}
/** Laporan: {judul, sub, bagian:[{judul, kolom:[[label,jenis]], baris, kaki}]}; jenis t teks, n angka, rp rupiah, d tanggal, p persen */
const tglAtau = v => /^\d{4}-/.test(v) ? tgl(v) : v || ''; // baris Total memuat teks di kolom tanggal
const tampilNilai = (v, j) => v === null || v === undefined || v === '' ? '' : j === 'rp' ? rp(v) : j === 'n' ? nf(v) : j === 'd' ? tglAtau(v) : j === 'p' ? fNum.format(Math.round(v * 1000) / 10) + '%' : String(v);
const kananJ = j => /^(n|rp|p)$/.test(j);
function unduhRapor(r, jenis, t) {
  const n = (r.judul + ' ' + (r.sub || '')).replace(/[^\w .-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!r.bagian.some(b => b.baris.length)) return roti('Belum ada data untuk diunduh.', 1);
  if (jenis === 'excel') return excel(n, r.bagian.map(b => [b.judul || r.judul, [b.kolom.map(k => k[0])].concat(b.baris.concat(b.kaki ? [b.kaki] : []).map(x => x.map((v, i) => b.kolom[i][1] === 'd' ? tglAtau(v) : b.kolom[i][1] === 'p' ? tampilNilai(v, 'p') : v === null || v === undefined ? '' : v))), b.warna]));
  buatPdf(t, () => api('pdf', { nama: n, judul: r.judul, sub: r.sub, bagian: r.bagian.map(b => ({ judul: b.judul, kolom: b.kolom.map(k => (kananJ(k[1]) ? '>' : '') + k[0]), warna: b.warna, baris: b.baris.map(x => x.map((v, i) => tampilNilai(v, b.kolom[i][1]))), kaki: b.kaki && b.kaki.map((v, i) => tampilNilai(v, b.kolom[i][1])) })) }));
}
function buatPdf(t, f) { const awal = t.innerHTML, usai = () => { t.disabled = false; t.innerHTML = awal; }; t.disabled = true; t.textContent = 'Membuat PDF…'; f().then(x => { usai(); x.ok ? unduh(x.nama, x.isi) : roti(x.pesan, 1); }, () => { usai(); roti('PDF belum dapat dibuat. Periksa koneksi.', 1); }); }
const tabelRapor = b => tabel(b.kolom.map(k => (kananJ(k[1]) ? '>' : '') + k[0]), b.baris.slice(0, 400).map((r, ix) => ({ w: b.warna && b.warna[ix], c: r.map((v, i) => e(tampilNilai(v, b.kolom[i][1]))) })), { kaki: b.kaki && b.kaki.map((v, i) => e(tampilNilai(v, b.kolom[i][1]))) }) + (b.baris.length > 400 ? '<p class="kecil redup">Menampilkan 400 dari ' + b.baris.length + ' baris. Unduh Excel untuk melihat semuanya.</p>' : '');
const unduhan = a => '<div class="unduh">' + tombol(ik('berkas') + 'Unduh PDF', a, 'pdf', 'pas') + tombol(ik('tabel') + 'Unduh Excel', a, 'excel', 'pas') + '</div>';

/* ---------- Data periode: sekali ambil, lalu semua laporan dihitung di perangkat ---------- */
S.lap = {};
function Lap(dari, sampai) {
  const k = dari + '_' + sampai; let x = S.lap[k];
  if (!x) { const s = LS.baca(kunciPribadi('lap'), null); x = S.lap[k] = s && s.k === k ? { d: s.d } : {}; }
  if (!x.jalan && x.v !== S.versi && !S.antre.length && (!x.gagal || Date.now() - x.gagal > 15000)) {
    const v = S.versi; x.jalan = true;
    api('laporan', { dari: dari, sampai: sampai }).then(r => { x.jalan = false; if (!r.ok) { if (r.kode === 'SESI') return sesiHabis(r.pesan); x.gagal = Date.now(); return; } x.d = r; x.v = v; x.gagal = 0; if (sampai >= hari()) LS.tulis(kunciPribadi('lap'), { k: k, d: r }); segarkan(); const u = S.laciUlang; if (u && el('dialog').open) { S.laciUlang = null; u(); } }, () => { x.jalan = false; x.gagal = Date.now(); });
  }
  return x.d || null;
}
const lapKini = () => { const p = pilihP(); return Lap(awalP(p), akhirP(p)); };
/** Data tambahan (log, closing, data awal) diambil sekali per versi. */
function ambil(nama, d) {
  const c = S.am || (S.am = {}), key = nama + JSON.stringify(d || {}), x = c[key] || (c[key] = {});
  if (!x.jalan && x.v !== S.versi && !S.antre.length && (!x.gagal || Date.now() - x.gagal > 15000)) {
    const v = S.versi; x.jalan = 1;
    api(nama, d).then(r => { x.jalan = 0; if (!r.ok) { if (r.kode === 'SESI') return sesiHabis(r.pesan); x.gagal = Date.now(); return; } x.d = r; x.v = v; segarkan(); }, () => { x.jalan = 0; x.gagal = Date.now(); });
  }
  return x.d || null;
}
const muatLap = '<div class="kartu kosong"><span class="bulat">' + ik('muat') + '</span><p>Menyiapkan data…</p></div>';
const daftarP = () => { const l = [], a = periodeDari(V().set.mulai || hari()); for (let p = periodeDari(hari()); p >= a && l.length < 24; p = geserP(p, -1)) l.push([p, namaP(p)]); return l.length ? l : [[periodeDari(hari()), namaP(periodeDari(hari()))]]; };
const pilihP = () => S.ui.per || (S.ui.per = periodeDari(hari()));
const periodeSel = () => pilihIn('per', '', pilihP(), daftarP());
INPUT.per = v => { S.ui.per = v; lepasFokus(); gambar(); };
const sementara = p => p > V().set.tertua;
const MASUK = { AWAL: 1, MASUK: 1, 'KOREKSI+': 1, 'PROD-MASUK': 1, 'RETUR-PROD': 1, KEMBALI: 1 };
const NJ = { AWAL: 'Saldo awal', MASUK: 'Masuk', KELUAR: 'Keluar', 'KOREKSI+': 'Koreksi tambah', 'KOREKSI-': 'Koreksi kurang', 'PROD-KELUAR': 'Bahan produksi', 'PROD-MASUK': 'Hasil produksi', 'RETUR-PROD': 'Retur produksi', KEMBALI: 'Kembali dari divisi' };
const jenisB = r => r[9] ? 'Waste' : NJ[r[1]];

/* ============================================================
 * PETUGAS BELANJA
 * ============================================================ */
const untukNama = u => /^PRO-/.test(u) ? 'Produksi' : u;
/** Permintaan barang yang sama digabung menjadi satu baris belanja. */
function kelompokBelanja(kapan) {
  const h = hari(), o = {}, urut = [];
  V().blj.filter(b => b.s !== 'DIBATALKAN' && b.s !== 'DITIMBANG' && (kapan === 'besok' ? b.t > h : b.t === h || (b.t < h && (b.s === 'DIMINTA' || (b.s === 'DIBELI' && !b.n))))).slice().reverse().forEach(b => {
    const k = b.k + '|' + (b.i || (b.s === 'TIDAK TERSEDIA' ? 'x' : '')); let g = o[k];
    if (!g) { g = o[k] = { key: k, k: b.k, ids: [], j: 0, u: {}, s: b.s, d: 0, h: 0, i: b.i || '', n: b.n, cb: '' }; urut.push(g); }
    g.ids.push(b.id); g.j = bul(g.j + b.j); const n = untukNama(b.u); g.u[n] = bul((g.u[n] || 0) + b.j); g.d += b.d || 0; g.h += b.h || 0; if (b.cb) g.cb = b.cb;
  });
  return urut;
}
const belumNota = () => { const o = {}; V().blj.forEach(b => { if (b.s === 'DIBELI' && !b.n && b.i) { const g = o[b.i] = o[b.i] || { i: b.i, k: b.k, d: 0, h: 0 }; g.d += b.d; g.h += b.h; } }); return Object.values(o); };
const uangKu = () => V().uang.find(x => x.s === 'DITERIMA');
const untukTeks = g => Object.keys(g.u).map(k => k + ' ' + nf(g.u[k]) + ' ' + brg(g.k).s).join(', ');
HAL.dbelanja = () => {
  const kp = S.ui.kapan || 'ini', l = kelompokBelanja(kp), beres = l.filter(g => g.s !== 'DIMINTA').length, besok = kelompokBelanja('besok').length, u = uangKu(), bn = belumNota(), sisa = u ? u.r - jml(bn, x => x.h) : 0, ps = l.length ? Math.round(beres / l.length * 100) : 0, ini = kp === 'ini';
  const uang = u ? '<span class="redup">Sisa uang belanja</span><div class="baris" style="justify-content:flex-start;align-items:baseline;flex-wrap:wrap"><b class="besar">' + rp(sisa) + '</b><span class="redup kecil">dari ' + rp(u.j) + '</span></div>' : info('tunggu', 'uang', V().uang.some(x => x.s === 'DISERAHKAN') ? 'Finance sudah menyerahkan uang. Konfirmasi di menu Uang belanja.' : 'Belum ada uang belanja hari ini.');
  const baris = g => {
    const b = brg(g.k), ok = g.s === 'DIBELI', x = g.s === 'TIDAK TERSEDIA';
    return '<button data-a="beli" data-x="' + e(g.key) + '"' + (g.n ? ' disabled' : '') + '><i class="cek' + (ok ? ' on' : x ? ' no' : '') + '">' + (ok ? ik('cek') : x ? ik('tutup') : '') + '</i><span><b' + (ok ? ' class="coret"' : '') + '>' + e(b.n) + '</b><small>' + (x ? 'Tidak tersedia' : ok ? nf(g.d) + ' ' + e(b.s) + ' · ' + rp(g.h) + (g.n ? ' · sudah di nota' : '') : e(untukTeks(g))) + '</small></span><b>' + nf(g.j) + ' ' + e(b.s) + '</b></button>';
  };
  return isi(kepala('Daftar belanja') + kartuGagal() + (S.lepas && S.antre.length ? info('tunggu', 'putus', 'Tersimpan di HP. Dikirim saat ada sinyal.') : '') + (besok ? segmen('kapan', kp, [['ini', 'Hari ini'], ['besok', 'Besok (' + besok + ')']]) : '') +
    (l.length && ini ? '<div class="kartu">' + uang + '<div class="baris"><b class="kecil">' + beres + ' dari ' + l.length + ' barang selesai</b><b class="kecil" style="color:var(--utama)">' + ps + '%</b></div>' + bar(ps) + '</div>' : '') +
    (l.length && beres === l.length && bn.length && ini ? '<div class="kartu kosong" style="margin:0"><span class="bulat">' + ik('beres') + '</span><div><h2>Semua barang sudah dibeli</h2><p class="redup">' + bn.length + ' barang telah dicatat. Lanjutkan untuk membuat nota belanja.</p></div>' + tombol('Buat nota belanja', 'ke', 'notabaru', 'utama') + '</div>' : '') +
    (l.length ? '<div class="kartu lis">' + l.map(baris).join('') + '</div>' : kosong('belanja', ini ? 'Belum ada daftar belanja untuk hari ini.' : 'Belum ada permintaan untuk besok.', tombol(ik('muat') + 'Muat ulang', 'perbarui', null, 'pas'))) + tombol('+ Barang di luar daftar', 'beliLain'));
};
AKSI.kapan = x => { S.ui.kapan = x; gambar(); };
BAWAH.dbelanja = () => { const n = belumNota().length; return n && kelompokBelanja('ini').some(g => g.s === 'DIMINTA') ? tombol('Buat nota (' + n + ' barang)', 'ke', 'notabaru') : ''; };
function lembarBeli(g) {
  const b = brg(g.k), f = S.ui.fb = { g: g, j: g.d || g.j || null, total: g.h || null, catatan: g.cb || '' };
  dialog(b.n, (g.ids.length ? '<p class="redup">Kebutuhan: ' + nf(g.j) + ' ' + e(b.s) + ' · ' + e(untukTeks(g)) + '</p>' : '') + bidang('Jumlah dibeli', angkaIn('fb', 'j', f.j, b.s, { k: 'jumbo' })) + bidang('Total harga', uangIn('fbR', '', f.total, 'jumbo')) + bidang('Catatan (opsional)', teksIn('fb', 'catatan', f.catatan, 'Contoh: harga naik, kualitas bagus...')) + tempatPesan + tombol('Simpan', 'simpanBeli', null, 'utama') + (g.ids.length ? tombol('Tidak tersedia', 'beliKosong', null, 'bahaya') : ''));
}
AKSI.beli = key => { const g = kelompokBelanja(S.ui.kapan || 'ini').find(x => x.key === key); if (g) lembarBeli(g); };
AKSI.beliLain = () => pilihBarang('Barang di luar daftar', b => !b.o, b => lembarBeli({ k: b.k, ids: [], j: 0, u: {}, d: 0, h: 0, i: '' }), 1);
INPUT.fb = (v, k) => { S.ui.fb[k] = k === 'j' ? num(v) : v; }; INPUT.fbR = v => { S.ui.fb.total = digit(v); };
const idBeli = () => 'BLI-' + idBaru().slice(0, 36);
AKSI.simpanBeli = () => { const f = S.ui.fb; if (!(f.j > 0)) return pesanD('Isi jumlah yang dibeli.'); if (!(f.total > 0)) return pesanD('Isi total harga.'); tutupDialog(); kirim('belanja.catat', { id: f.g.i || idBeli(), k: f.g.k, ids: f.g.ids, j: f.j, total: f.total, catatan: f.catatan }); gambar(); };
AKSI.beliKosong = () => { const f = S.ui.fb; tutupDialog(); kirim('belanja.catat', { id: idBeli(), k: f.g.k, ids: f.g.ids, kosong: 1, catatan: f.catatan }); gambar(); };

/* ---------- Buat nota ---------- */
const drafNota = () => S.draf.nota || (S.draf.nota = { penjual: '', jenis: 'NOTA', nomor: '', cara: uangKu() ? 'UANG' : 'TRANSFER', jatuhTempo: '', foto: '', tidak: {}, total: null });
const isiNota = d => belumNota().filter(x => !d.tidak[x.i]);
const vendorCocok = n => V().vnd.find(y => y.n.toLowerCase() === n.trim().toLowerCase());
JUDUL.notabaru = () => ['Buat nota'];
HAL.notabaru = () => {
  const d = drafNota(), l = belumNota(), p = isiNota(d), tot = jml(p, x => x.h), cara = [['UANG', 'Uang belanja'], ['KAS', 'Kas kecil'], ['TRANSFER', 'Transfer'], ['TEMPO', 'Tempo']];
  if (!l.length) return isi(kosong('nota', 'Belum ada barang yang dibeli. Isi hasil belanja di Daftar belanja dulu.', tombol('Buka daftar belanja', 'menu', 'dbelanja', 'pas')));
  return isi('<div class="kartu form">' + bidang('Nama penjual / toko', penjualIn('nPenjual', d.penjual)) + '<div class="bidang"><span>Jenis bukti</span>' + segmen('nJenis', d.jenis, [['NOTA', 'Nota'], ['SEMENTARA', 'Bukti sementara']]) + '</div>' + (d.jenis === 'NOTA' ? bidang('Nomor nota', teksIn('nNomor', '', d.nomor, 'Sesuai yang tertulis di nota')) : '<p class="kecil redup">Untuk kertas bertanda tangan. Nomornya dibuat otomatis.</p>') + fotoIn('nFoto', d.foto, 'Ambil foto bukti (wajib)') + '</div>' +
    '<div class="kartu form"><div class="bidang"><span>Cara bayar</span><div class="tiga dua2">' + cara.map(o => '<button class="opsi" data-a="nCara" data-x="' + o[0] + '" aria-pressed="' + (o[0] === d.cara) + '"' + (o[0] === 'UANG' && !uangKu() ? ' disabled' : '') + '>' + o[1] + '</button>').join('') + '</div></div>' + (d.cara === 'TEMPO' ? '<div class="bidang"><span>Jatuh tempo</span>' + tglSel('nTempo', '', d.jatuhTempo, 'Pilih jatuh tempo', { min: hari() }) + '</div>' : '') + '</div>' +
    '<div class="kartu"><div class="baris"><h3>Barang dalam nota</h3>' + lencana(p.length + ' barang', 'lembut') + '</div>' + l.map(x => '<button class="lbr" data-a="nPilih" data-x="' + e(x.i) + '"><i class="cek' + (d.tidak[x.i] ? '' : ' on') + '">' + (d.tidak[x.i] ? '' : ik('cek')) + '</i><span>' + e(brg(x.k).n) + ' · ' + nf(x.d) + ' ' + e(brg(x.k).s) + '</span><b>' + rp(x.h) + '</b></button>').join('') + '<hr class="pisah">' + br('Total rincian', rp(tot)) + bidang('Total yang tertulis di nota', uangIn('nTotal', '', d.total)) + '<div id="nCocok" class="kanan">' + cocokNota(d, tot) + '</div></div>');
};
const cocokNota = (d, tot) => d.total === null ? '' : Math.abs(d.total - tot) < 1 ? lencana('Total cocok', 'baik') : '<span class="pesan" style="justify-content:flex-end">' + ik('salah') + 'Berbeda ' + rp(Math.abs(d.total - tot)) + ' dari rincian</span>';
INPUT.nPenjual = v => { const d = drafNota(), x = vendorCocok(v); d.penjual = v; if (x && x.tp && !d.jatuhTempo) d.jatuhTempo = hari(x.tp); simpanDraf(); bingkai(); };
INPUT.nNomor = v => { drafNota().nomor = v; simpanDraf(); bingkai(); };
INPUT.nTempo = v => { drafNota().jatuhTempo = v; simpanDraf(); gambar(); };
INPUT.nFoto = (v, x, t) => bacaFoto(t, f => { drafNota().foto = f; simpanDraf(); if (S.hal === 'notabaru') gambar(); });
INPUT.nTotal = v => { const d = drafNota(); d.total = digit(v); simpanDraf(); el('nCocok').innerHTML = cocokNota(d, jml(isiNota(d), x => x.h)); bingkai(); };
AKSI.nJenis = x => { drafNota().jenis = x; simpanDraf(); gambar(); }; AKSI.nCara = x => { drafNota().cara = x; simpanDraf(); gambar(); };
AKSI.nPilih = x => { const d = drafNota(); if (d.tidak[x]) delete d.tidak[x]; else d.tidak[x] = 1; simpanDraf(); gambar(); };
BAWAH.notabaru = () => { if (!belumNota().length) return ''; const d = drafNota(), p = isiNota(d), tot = jml(p, x => x.h); return tombol('Kirim ke gudang', 'kirimNota', null, 'utama', !p.length || d.penjual.trim().length < 2 || (d.jenis === 'NOTA' && !d.nomor.trim()) || !d.foto || (d.cara === 'TEMPO' && !d.jatuhTempo) || d.total === null || Math.abs(d.total - tot) >= 1); };
AKSI.kirimNota = () => { const d = drafNota(), p = isiNota(d); kirim('nota.buat', { penjual: d.penjual.trim(), jenis: d.jenis, nomor: d.nomor.trim(), cara: d.cara, jatuhTempo: d.jatuhTempo, foto: d.foto, beli: p.map(x => x.i), total: jml(p, x => x.h) }); delete S.draf.nota; simpanDraf(); ke('notasaya', null, 1); roti('Nota dikirim ke gudang'); };
HAL.notasaya = () => isi(kepala('Nota saya', tombol(ik('tambah') + 'Buat nota', 'ke', 'notabaru', 'pas')) + kartuGagal() + '<div class="daftar">' + (V().nota.length ? V().nota.map(n => '<button class="kartu" data-a="bukaNota" data-x="' + e(n.id) + '"><div class="baris" style="width:100%"><h3>' + e(n.n) + '</h3>' + lSt(n.s) + '</div><span class="kecil redup">' + tgl(n.t) + ' · ' + e(n.no || 'Bukti sementara') + ekor(n) + '</span><hr class="pisah"><div class="baris" style="width:100%"><span class="redup">' + e(n.c) + '</span><b>' + rp(n.tot) + '</b></div>' + (n.s === 'SELISIH' && n.al ? info('masalah', 'salah', 'Alasan selisih: ' + e(n.al)) : '') + '</button>').join('') : kosong('nota', 'Belum ada nota. Nota yang Anda kirim akan tampil di sini.')) + '</div>');

/* ---------- Uang belanja petugas ---------- */
const kartuUang = x => x.s === 'DISERAHKAN' ? '<div class="kartu"><span class="kecil redup">' + tgl(x.t) + '</span><h2>' + e(x.g) + ' menyerahkan ' + rp(x.j) + '</h2><p class="redup">Konfirmasi setelah Anda menerima uang tunainya.</p>' + tombol('Uang sudah diterima', 'uTerima', x.id, 'utama', x.kirim) + '</div>' :
  '<div class="kartu"><div class="baris"><h3>' + tgl(x.t) + '</h3>' + lSt(x.s) + '</div><hr class="pisah">' + br('Uang diterima', rp(x.j)) + br('Nota tunai', rp(x.n)) + br('Biaya lain (parkir, angkut)', rp(x.b)) + x.by.map(b => '<div class="baris kecil"><span class="redup">· ' + e(b.n) + (b.c ? ', ' + e(b.c) : '') + '</span><span>' + rp(b.j) + (x.s === 'DITERIMA' && !b.kirim ? ' <button class="tautan" data-a="uHapusBiaya" data-x="' + e(b.id) + '">Hapus</button>' : '') + '</span></div>').join('') + '<hr class="pisah">' +
  (x.r < 0 ? info('tunggu', 'uang', 'Penggantian untuk Anda ' + rp(-x.r)) : '<div><span class="redup">' + (x.s === 'DILAPORKAN' ? 'Sisa dilaporkan' : 'Sisa seharusnya') + '</span><br><b class="besar">' + rp(x.s === 'DILAPORKAN' ? x.l : x.r) + '</b></div>') + (x.s === 'DITERIMA' ? tombol('+ Tambah biaya', 'uBiaya', x.id) + tombol('Laporkan sisa uang', 'uLapor', x.id, 'utama', x.kirim) : info('', 'info', 'Menunggu pemeriksaan dan penutupan oleh Finance.')) + '</div>';
HAL.uangsaya = () => {
  const l = V().uang, k = l.filter(x => x.s !== 'SELESAI'), rw = l.filter(x => x.s === 'SELESAI');
  return isi(kepala('Uang belanja') + kartuGagal() + (k.length ? k.map(kartuUang).join('') : kosong('uang', 'Belum ada uang belanja. Finance akan menyerahkannya sebelum belanja.')) + (rw.length ? '<h3 style="margin-top:8px">Riwayat hari sebelumnya</h3>' + rw.map(x => '<div class="kartu"><div class="baris"><div><b>' + tgl(x.t) + '</b><div class="redup kecil">Diterima ' + rp(x.j) + ' · Kembali ' + rp(x.k) + (x.d ? ' · Selisih ' + rp(x.d) : '') + '</div></div>' + lSt(x.d ? 'SELISIH' : 'SELESAI') + '</div></div>').join('') : ''));
};
AKSI.uTerima = id => { kirim('uang.terima', { id: id }); gambar(); roti('Uang belanja diterima'); };
AKSI.uBiaya = id => { S.ui.fbi = { idUang: id, jenis: 'Parkir', jumlah: null, catatan: '' }; dialog('Tambah biaya', bidang('Jenis', pilihIn('fbi', 'jenis', 'Parkir', ['Parkir', 'Ongkos angkut', 'Bensin', 'Kantong plastik', 'Lainnya'].map(x => [x, x]))) + bidang('Jumlah', uangIn('fbiR', '', null, 'jumbo')) + bidang('Keterangan (opsional)', teksIn('fbi', 'catatan', '', 'Contoh: parkir Pasar Induk')) + '<p class="kecil redup">Biaya ini tidak masuk ke harga pokok barang.</p>' + tempatPesan + tombol('Simpan biaya', 'uSimpanBiaya', null, 'utama')); };
INPUT.fbi = (v, k) => { S.ui.fbi[k] = v; }; INPUT.fbiR = v => { S.ui.fbi.jumlah = digit(v); };
AKSI.uSimpanBiaya = () => { const f = S.ui.fbi; if (!(f.jumlah > 0)) return pesanD('Isi jumlah biaya.'); tutupDialog(); kirim('uang.biaya', f); gambar(); };
AKSI.uHapusBiaya = id => { kirim('uang.hapusBiaya', { id: id }); gambar(); };
AKSI.uLapor = id => {
  const x = V().uang.find(y => y.id === id), bn = belumNota().length;
  if (bn) return dialog('Masih ada barang tanpa nota', '<p>' + bn + ' barang sudah dibeli tetapi belum dibuatkan nota.</p>' + tombol('Buat nota', 'bukaNotaBaru', null, 'utama'));
  S.ui.uSisa = Math.max(0, x.r); dialog('Laporkan sisa uang', br('Sisa seharusnya', rp(Math.max(0, x.r))) + bidang('Uang tunai yang Anda pegang', uangIn('uSisa', '', S.ui.uSisa, 'jumbo')) + '<p class="kecil redup">Setelah dilaporkan, nota tunai dan biaya tidak dapat ditambah lagi.</p>' + tombol('Kirim laporan', 'uKirimLapor', id, 'utama'));
};
AKSI.bukaNotaBaru = () => { tutupDialog(); ke('notabaru'); };
INPUT.uSisa = v => { S.ui.uSisa = digit(v) || 0; };
AKSI.uKirimLapor = id => { tutupDialog(); kirim('uang.lapor', { id: id, sisa: S.ui.uSisa }); gambar(); roti('Laporan dikirim ke Finance'); };

/* ============================================================
 * RINCIAN NOTA (semua peran)
 * ============================================================ */
const tujuanTeks = i => (i.tj || []).map(t => (t.t === 'DIVISI' ? t.d : t.t === 'PRODUKSI' ? 'Batch ' + t.b : 'Gudang') + ' ' + nf(t.j) + ' ' + brg(i.k).s).join(', ');
const lBayar = n => n.b === 'LUNAS' ? lencana(n.u ? 'Lunas dari uang belanja' : 'Lunas', 'baik') : n.jt && n.jt < hari() ? lencana('Jatuh tempo', 'masalah') : lSt(n.b);
AKSI.bukaNota = id => {
  const n = V().nota.find(x => x.id === id); if (!n) return;
  const pr = saya().peran, cek = (pr === 'finance' || pr === 'pemilik') && n.s !== 'DIBELI' && !n.kirim, ubah = !n.kirim && (kelola() || (pr === 'belanja' && n.s === 'DIBELI'));
  const item = i => { const b = brg(i.k); return '<div class="baris"><div><b>' + e(b.n) + '</b><div class="kecil redup">' + nf(i.j) + (i.f !== 1 ? ' × ' + nf(i.f) : '') + ' ' + e(b.s) + ' × ' + rp(i.h / (i.j || 1)) + (i.tm !== undefined ? '<br>Ditimbang ' + nf(i.tm) + ' ' + e(b.s) + (i.tl ? ', ditolak ' + nf(i.tl) : '') + (tujuanTeks(i) ? '<br>' + e(tujuanTeks(i)) : '') : '') + '</div></div><b>' + rp(i.h) + '</b></div>'; };
  laci(n.n, '<div class="cipb">' + lSt(n.s) + lBayar(n) + (n.l ? lencana('Terlambat', 'masalah') : '') + '</div>' + (n.al ? info('masalah', 'salah', e(n.al)) : '') + '<div class="kotak">' + br(n.jb || 'Nota', e(n.no || '-')) + br('Tanggal nota', tgl(n.tn || n.t)) + br('Cara bayar', e(n.c)) + (n.jt ? br('Jatuh tempo', tgl(n.jt)) : '') + br('Dibuat oleh', e(n.o)) + (n.tb ? br('Ditimbang oleh', e(n.tb)) : '') + (n.aj ? br('Pengajuan', e(n.aj)) : '') + '</div><h3>Daftar barang (' + n.i.length + ')</h3><div class="kotak">' + n.i.map(item).join('<hr class="pisah">') + '</div>' + br('Total nota', '<span class="besar">' + rp(n.tot) + '</span>') + (n.f ? tombol(ik('kamera') + 'Lihat foto bukti', 'lihatFoto', n.f) : ''),
    (ubah ? tombol('Perbaiki', 'ubahNota', id) : '') + (cek && n.s !== 'SELISIH' ? tombol('Selisih', 'nSelisih', id) : '') + (cek && n.s !== 'COCOK' ? tombol('Cocok', 'nCocok', id, 'utama') : ''), tgl(n.t));
};
AKSI.nCocok = id => { tutupDialog(); kirim('nota.cocok', { id: id }); gambar(); roti('Nota ditandai cocok'); };
AKSI.nSelisih = id => tanyaAlasan('Tandai selisih', a => { kirim('nota.selisih', { id: id, alasan: a }); gambar(); }, 'Contoh: total nota tertulis Rp 250.000, rincian Rp 245.000');
AKSI.ubahNota = id => {
  const n = V().nota.find(x => x.id === id); S.ui.fn = { id: id, nomor: n.no, item: {} };
  laci('Perbaiki nota', '<p class="redup">Hanya harga dan nomor bukti yang dapat diubah. Harga rata-rata dan biaya produksi dihitung ulang otomatis.</p>' + bidang('Nomor bukti', teksIn('fnN', '', n.no)) + n.i.map(i => bidang(brg(i.k).n + ' · ' + nf(i.j) + (i.f !== 1 ? ' × ' + nf(i.f) : '') + ' ' + brg(i.k).s + ' (total harga)', uangIn('fnR', i.k, i.h))).join('') + tempatPesan, tombol('Batal', 'tutupDialog') + tombol('Simpan perbaikan', 'simpanUbahNota', null, 'utama'), e(n.n));
};
INPUT.fnN = v => { S.ui.fn.nomor = v; }; INPUT.fnR = (v, k) => { S.ui.fn.item[k] = digit(v) || 0; };
AKSI.simpanUbahNota = (x, t) => { const f = S.ui.fn; simpan('nota.perbaiki', { id: f.id, nomor: f.nomor, item: Object.keys(f.item).map(k => ({ k: k, sub: f.item[k] })) }, t, 'Nota diperbaiki dan nilai dihitung ulang'); };

/* ============================================================
 * ADMIN: BERANDA DAN PERMINTAAN
 * ============================================================ */
const jatuhHitung = b => { if (b.l || b.x) return false; const h = hari(); return b.f === 'Harian' ? b.ho !== h : b.f === 'Mingguan' ? !b.ho || b.ho <= geser(h, -7) : !b.ho || periodeDari(b.ho) !== periodeDari(h); };
const menipis = () => V().brg.filter(b => !b.l && !b.x && b.m > 0 && b.q <= b.m).sort((a, b) => a.q / a.m - b.q / b.m);
const tanpaHarga = b => b.q > 0 && !b.h;
const banner = (t, a, x) => '<button class="info tunggu lbr2" data-a="' + a + '" data-x="' + x + '">' + ik('awas') + '<div style="flex:1">' + t + '</div>' + ik('lanjut') + '</button>';
/** Pengingat sampai hari pertama sistem dipakai. */
const bannerAwal = () => { const m = V().set.mulai; return m && hari() <= m ? banner('Sistem mulai dipakai ' + tgl(m) + '. Isi atau perbarui stok awal sebelum tim mulai mencatat.', 'ke', 'awal') : ''; };
HAL.beranda = () => {
  const v = V(), pm = v.prm.filter(p => p.g === 'DIAJUKAN'), nt = v.nota.filter(n => n.s === 'DIBELI'), bt = v.bch.filter(b => b.s === 'DIAJUKAN'), mp = menipis(), jd = v.brg.filter(jatuhHitung), fr = {};
  jd.forEach(b => { const k = b.f + ' - ' + (b.r || 'Tanpa rak'); fr[k] = (fr[k] || 0) + 1; });
  const blok = (t, n, a, x, l) => '<button class="kartu ring" data-a="' + a + '" data-x="' + x + '"><div class="baris" style="width:100%"><h3>' + t + '</h3><b class="besar">' + n + '</b></div><hr class="pisah">' + (l.length ? l.slice(0, 3).map(y => '<div class="baris" style="width:100%"><span>' + y[0] + '</span><span class="redup kanan">' + y[1] + '</span></div>').join('<hr class="pisah">') : '<span class="redup">Tidak ada</span>') + '</button>';
  return isi(kepala('Beranda', '', 'Ringkasan operasional hari ini · ' + tgl(hari())) + kartuGagal() + bannerAwal() + (v.perlu.harga + v.perlu.bukti ? banner('Data awal belum lengkap: ' + v.perlu.harga + ' barang tanpa harga, ' + v.perlu.bukti + ' transaksi tanpa nomor bukti. Lengkapi sebelum closing.', 'ke', 'kurang') : '') + '<div class="kisi3">' +
    blok('Permintaan menunggu', pm.length, 'menu', 'antrean', pm.map(p => ['<b>' + e(p.id) + '</b>', e(p.d)])) + blok('Barang akan ditimbang', nt.length, 'menu', 'masukbrg', nt.map(n => [e(n.n), n.i.length + ' barang'])) + blok('Batch menunggu konfirmasi', bt.length, 'menu', 'produksi', bt.map(b => ['<b>' + e(b.id) + '</b>', e(brg(b.k).n)])) +
    blok('Stok menipis', mp.length, 'lihatStok', 'menipis', mp.map(b => [e(b.k + ' ' + b.n), '<b>' + nf(b.q) + ' ' + e(b.s) + '</b>'])) + blok('Segera kedaluwarsa', v.kdl.length, 'ke', 'kedaluwarsa', v.kdl.map(k => [e(brg(k.k).n), tgl(k.t)])) + blok('Jadwal hitung hari ini', jd.length, 'menu', 'opname', Object.keys(fr).map(k => [e(k), fr[k] + ' barang'])) + '</div>', 'lebar');
};
AKSI.lihatStok = s => { S.ui.fs = { c: '', r: '', s: s }; S.ui.cari = ''; ke('stok', null, 1); };
JUDUL.kedaluwarsa = () => ['Segera kedaluwarsa'];
HAL.kedaluwarsa = () => isi('<p class="redup">Dahulukan barang ini. Tandai selesai bila barang dengan tanggal tersebut sudah habis dipakai.</p>' + (V().kdl.length ? tabel(['Barang', 'Sumber', 'Kedaluwarsa', '>Tindakan'], V().kdl.map(k => ({ c: ['<b>' + e(brg(k.k).n) + '</b>', e(k.r), lencana(tgl(k.t), k.t < hari() ? 'masalah' : 'tunggu'), '<button class="tombol pas" data-a="kdSelesai" data-x="' + e(k.i) + '" data-p="' + e(k.k) + '">Selesai</button>'] }))) : kosong('beres', 'Tidak ada barang yang mendekati tanggal kedaluwarsa dalam 14 hari.')), 'lebar');
AKSI.kdSelesai = (i, t) => { kirim('kedaluwarsa.selesai', { i: i, k: t.dataset.p }); gambar(); };

/* Permintaan: daftar dan rincian berdampingan di laptop */
const prmBuka = p => !p.kirim && /^(DIAJUKAN|DISETUJUI)$/.test(p.g);
HAL.antrean = () => {
  const s = S.ui.tabAnt || 'DIAJUKAN', q = (S.ui.cari || '').toLowerCase(), g = V().prm.filter(p => p.g), n = x => g.filter(p => p.g === x).length, w = luas();
  const l = g.filter(p => (s === 'z' ? !/^(DIAJUKAN|DISETUJUI)$/.test(p.g) : p.g === s) && (!q || (p.id + ' ' + p.d + ' ' + p.o).toLowerCase().indexOf(q) >= 0)), pl = w && (l.find(p => p.id === S.ui.pilPrm) || l[0]); if (pl) S.ui.pilPrm = pl.id;
  const kartu = p => '<button class="kartu rapat' + (pl && pl.id === p.id ? ' pil' : '') + '" data-a="' + (w ? 'pilPrm' : 'ke') + '" data-x="' + (w ? e(p.id) : 'proses') + '" data-p="' + e(p.id) + '"><div class="baris" style="width:100%"><b>' + e(nomor(p.id)) + '</b><span class="cipb">' + lDd(p) + lSt(p.g) + '</span></div><div class="baris" style="width:100%"><span>' + e(p.d) + ' · ' + p.i.filter(x => !x.l).length + ' barang</span><span class="kecil redup">' + tgl(p.t) + '</span></div>' + (p.kirim ? '<span class="kecil redup">Mengirim…</span>' : '') + '</button>';
  const kiri = segmen('tabAnt', s, [['DIAJUKAN', 'Menunggu (' + n('DIAJUKAN') + ')'], ['DISETUJUI', 'Disetujui (' + n('DISETUJUI') + ')'], ['z', 'Selesai']]) + cariDi('cariAnt', 'Cari kode atau divisi...') + kartuGagal() + '<div class="daftar satu">' + (l.length ? l.map(kartu).join('') : kosong('beres', s === 'DIAJUKAN' ? 'Tidak ada permintaan yang menunggu.' : s === 'DISETUJUI' ? 'Tidak ada barang yang menunggu diserahkan.' : 'Belum ada permintaan selesai.')) + '</div>';
  return isi(kepala('Permintaan') + (w ? '<div class="panel2"><div class="kol">' + kiri + '</div>' + (pl ? '<div class="kartu">' + rincianPrm(pl, 1) + (bisaBalik(pl) ? '<hr class="pisah"><div class="aksi">' + aksiBalik(pl) + '</div>' : '') + '</div>' : '<div></div>') + '</div>' : kiri), 'lebar');
};
AKSI.tabAnt = x => { S.ui.tabAnt = x; S.ui.pilPrm = null; S.ui.form = null; gambar(); };
AKSI.pilPrm = x => { S.ui.pilPrm = x; S.ui.form = null; gambar(); };
/** Kotak cari yang menggambar ulang halaman, dengan kursor tetap di tempatnya. */
INPUT.cariAnt = v => { S.ui.cari = v; clearTimeout(S.tc); S.tc = setTimeout(() => { gambar(); const i = el('layar').querySelector('[data-i=cariAnt]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 180); };
function formPrm(p) { if (!S.ui.form || S.ui.form.id !== p.id + p.g) S.ui.form = { id: p.id + p.g, penerima: p.o, a: '', i: p.i.filter(x => !x.l).map(x => { const batas = p.g === 'DISETUJUI' ? x.s : x.j; return { k: x.k, batas: batas, j: p.g === 'DISETUJUI' ? batas : Math.min(batas, brg(x.k).b) }; }).filter(x => x.batas > 0) }; return S.ui.form; }
function prmSiap(p) { const f = formPrm(p), serah = p.g === 'DISETUJUI'; return f.i.every(x => x.j !== null && x.j <= x.batas && (serah || x.j <= brg(x.k).b)) && f.i.some(x => x.j > 0) && (f.i.every(x => x.j === x.batas) || f.a.trim().length > 2) && (!serah || f.penerima.trim().length > 1); }
const kurangPrm = (x, serah) => { const b = brg(x.k); return x.j > x.batas ? 'Melebihi yang ' + (serah ? 'disetujui' : 'diminta') : !serah && x.batas > b.b ? 'Stok kurang ' + nf(bul(x.batas - b.b)) + ' ' + e(b.s) : ''; };
const aksiPrm = p => { const serah = p.g === 'DISETUJUI'; return tombol(serah ? 'Lepas pesanan' : 'Tolak', serah ? 'lepasPrm' : 'tolakPrm', p.id, serah ? '' : 'bahaya') + tombol(serah ? ik('beres') + 'Serahkan barang' : 'Setujui permintaan', 'jalankanPrm', p.id, 'utama', !prmSiap(p)); };
const alasanPrm = f => f.i.some(x => x.j !== x.batas) ? bidang('Alasan perubahan jumlah', teksIn('pAlasan', '', f.a, 'Contoh: stok gudang menipis')) : '';
function rincianPrm(p, dalam) {
  const serah = p.g === 'DISETUJUI', gd = p.i.filter(x => !x.l), kp = '<div class="baris"><h2>' + e(nomor(p.id)) + ' <span style="font-weight:500">· ' + e(p.d) + '</span></h2><span class="cipb">' + lDd(p) + lSt(p.g) + '</span>' + '</div><p class="kecil redup">Peminta: ' + e(p.o) + ' · dibutuhkan ' + tgl(p.t) + ' · dibuat ' + e(p.w.slice(11)) + '</p>' + (p.c ? info('', 'daftar', e(p.c)) : '');
  if (!prmBuka(p)) { return kp + tabel(['Barang', '>Diminta', '>Disetujui', '>Diserahkan'], gd.map(x => ({ c: ['<b>' + e(brg(x.k).n) + '</b><small>' + e(x.k) + '</small>', nf(x.j) + ' ' + e(brg(x.k).s), x.s === null ? '-' : nf(x.s), x.x === null ? '-' : nf(x.x)] }))) + (p.p ? br('Penerima', e(p.p)) : '') + gd.filter(x => x.a).map(x => info('', 'info', '<b>' + e(brg(x.k).n) + '</b>' + e(x.a))).join(''); }
  const f = formPrm(p);
  return kp + tabel(serah ? ['Nama barang', '>Stok buku', '>Disetujui', '>Diserahkan'] : ['Barang', '>Stok bebas', '>Diminta', '>Disetujui'], f.i.map((x, i) => { const b = brg(x.k); return { c: ['<b>' + e(b.n) + '</b><small>' + e(b.k) + (b.r ? ' · ' + e(b.r) : '') + '</small>', nf(serah ? b.q : b.b) + ' ' + e(b.s), nf(x.batas) + ' ' + e(b.s), '<div><div class="selin">' + angkaIn('pJml', i, x.j, '', { k: 'angka', l: 'Jumlah ' + b.n }) + '<span class="unit">' + e(b.s) + '</span></div><div class="kecil merahT" id="pk' + i + '">' + kurangPrm(x, serah) + '</div></div>'] }; })) +
    '<div id="pAl">' + alasanPrm(f) + '</div>' + (serah ? segTgl('pTgl', f.tgl, f.i.filter(x => x.j > 0).map(x => x.k)) + bidang('Nama penerima', teksIn('pTerima', '', f.penerima, 'Nama orang yang mengambil')) : '') + (dalam ? '<hr class="pisah"><div class="aksi" id="pAksi">' + aksiPrm(p) + '</div>' : '');
}
const prmKini = () => V().prm.find(x => x.id === (S.hal === 'proses' ? S.par : S.ui.pilPrm)), segarAksi = () => { const w = el('pAksi'); if (w) w.innerHTML = aksiPrm(prmKini()); bingkai(); };
INPUT.pJml = (v, i) => { const f = S.ui.form, x = f.i[i], ada = !!el('pAl').innerHTML; x.j = num(v); el('pk' + i).innerHTML = kurangPrm(x, prmKini().g === 'DISETUJUI'); const h = alasanPrm(f); if (!!h !== ada) el('pAl').innerHTML = h; segarAksi(); };
INPUT.pAlasan = v => { S.ui.form.a = v; segarAksi(); }; INPUT.pTerima = v => { S.ui.form.penerima = v; segarAksi(); };
JUDUL.proses = id => [id];
HAL.proses = id => { const p = V().prm.find(x => x.id === id); return isi(p ? '<div class="kartu">' + rincianPrm(p) + '</div>' : kosong('daftar', 'Permintaan tidak ditemukan.')); };
BAWAH.proses = id => { const p = V().prm.find(x => x.id === id); return p && prmBuka(p) ? '<div class="dua">' + aksiPrm(p) + '</div>' : p && bisaBalik(p) ? '<div class="dua">' + aksiBalik(p) + '</div>' : ''; };
const usaiPrm = () => { S.ui.form = null; if (S.hal === 'proses') mundur(); else gambar(); };
AKSI.jalankanPrm = id => {
  const p = V().prm.find(x => x.id === id), f = formPrm(p), serah = p.g === 'DISETUJUI', item = p.i.filter(x => !x.l).map(x => { const y = f.i.find(z => z.k === x.k) || { j: 0, batas: 0 }; return { k: x.k, j: y.j, a: y.j === y.batas ? '' : f.a }; });
  kirim(serah ? 'permintaan.serahkan' : 'permintaan.setujui', serah ? { id: id, tgl: tglA(f.tgl), penerima: f.penerima, item: item } : { id: id, item: item }); usaiPrm(); roti(serah ? 'Barang diserahkan' : 'Permintaan disetujui');
};
AKSI.tolakPrm = id => tanyaAlasan('Tolak permintaan', a => { kirim('permintaan.tolak', { id: id, alasan: a }); usaiPrm(); }, 'Contoh: stok bahan sedang kosong...');
AKSI.lepasPrm = id => tanyaAlasan('Lepas pesanan', a => { kirim('permintaan.lepas', { id: id, alasan: a }); usaiPrm(); }, 'Contoh: tidak diambil sampai sore...');

/* ============================================================
 * PENGAMBILAN DADAKAN: barang sudah diambil tanpa pengajuan
 * ============================================================ */
/** Tanggal ambil: barang yang diambil setelah gudang tutup dicatat esoknya, tetapi masuk laporan hari kemarin. */
const pilTgl = () => [0, -1, -2].map(n => hari(n)).filter(t => !V().set.mulai || t >= V().set.mulai).filter(t => periodeDari(t) >= V().set.tertua), tglA = t => pilTgl().indexOf(t) > 0 ? t : hari();
const segTgl = (a, t, kode) => { const o = pilTgl(), x = tglA(t), h = x < hari() ? kode.filter(k => brg(k).ho && brg(k).ho >= x) : []; return o.length < 2 ? '' : '<div class="bidang"><span>Diambil pada</span>' + segmen(a, x, o.map((d, i) => [d, i === 0 ? 'Hari ini' : i === 1 ? 'Kemarin' : tgl(d).slice(0, -5)])) + (x < hari() ? '<span class="kecil redup">Masuk ke laporan ' + tgl(x) + '.</span>' : '') + (h.length ? info('tunggu', 'awas', '<b>Sudah diopname setelah barang diambil</b>' + h.map(k => e(brg(k).n)).join(', ') + '. Bila barang ini sudah tidak ada saat dihitung, stoknya akan berkurang dua kali. Hitung ulang di Opname setelah mencatat.') : '') + '</div>'; };
const tglP = p => p.dd ? p.t : p.w.slice(0, 10);
const drafAmbil = () => S.draf.ambil || (S.draf.ambil = { divisi: '', penerima: '', catatan: '', item: [] });
const salahAmbil = x => { const b = brg(x.k); return x.j > b.q ? 'Stok fisik hanya ' + nf(b.q) + ' ' + b.s : ''; };
const ketAmbil = x => { const b = brg(x.k), s = salahAmbil(x); return s ? '<span class="merahT">' + e(s) + '</span>' : x.j > b.b ? '<span style="color:var(--tunggu-teks)">Memakai ' + nf(bul(x.j - b.b)) + ' ' + e(b.s) + ' yang sudah dipesan permintaan lain</span>' : 'Stok ' + nf(b.q) + ' ' + e(b.s); };
/* ---------- Kembalikan barang dan batalkan salah catat ---------- */
const bisaBalik = p => kelola() && p.g === 'DISERAHKAN' && !p.kirim && p.i.some(x => !x.l && x.x > 0);
const aksiBalik = p => tombol('Batalkan catatan', 'balikBatal', p.id, 'bahaya') + tombol(ik('balik') + 'Kembalikan barang', 'balikForm', p.id);
AKSI.balikBatal = id => { const p = V().prm.find(x => x.id === id); tanyaAlasan('Batalkan catatan', a => { kirim('permintaan.kembali', { id: id, cara: 'BATAL', alasan: a }); gambar(); roti('Catatan dibatalkan, stok kembali seperti semula'); }, 'Contoh: salah ketik jumlah, seharusnya 2 kg'); el('dialog').querySelector('.di').insertAdjacentHTML('afterbegin', '<p class="redup">Semua barang di ' + e(p.id) + ' masuk lagi ke stok: ' + ringkasItem(p) + '. Setelah itu Anda bisa mencatat ulang yang benar.</p>'); };
AKSI.balikForm = id => { const p = V().prm.find(x => x.id === id); S.ui.fkb = { id: id, a: '', i: {} }; dialog('Kembalikan barang', '<p class="redup">' + e(p.d) + ', diambil ' + e(p.p) + '. Isi hanya barang yang kembali dan masih layak pakai. Yang rusak dicatat di Waste.</p>' + p.i.filter(x => !x.l && x.x > 0).map(x => bidang(brg(x.k).n + ' · diambil ' + nf(x.x) + ' ' + brg(x.k).s, angkaIn('fkbJ', x.k, null, brg(x.k).s))).join('') + bidang('Alasan (wajib)', teksIn('fkbA', '', '', 'Contoh: tidak jadi dipakai')) + tempatPesan + tombol('Masukkan kembali ke stok', 'balikSimpan', null, 'utama')); };
INPUT.fkbJ = (v, k) => { S.ui.fkb.i[k] = num(v); }; INPUT.fkbA = v => { S.ui.fkb.a = v; };
AKSI.balikSimpan = () => {
  const f = S.ui.fkb, p = V().prm.find(x => x.id === f.id), l = Object.keys(f.i).filter(k => f.i[k] > 0).map(k => ({ k: k, j: f.i[k] })), lebih = l.find(x => x.j > p.i.find(y => y.k === x.k && !y.l).x);
  if (!l.length) return pesanD('Isi jumlah barang yang kembali.'); if (lebih) return pesanD(brg(lebih.k).n + ' yang kembali melebihi yang diambil.'); if (f.a.trim().length < 3) return pesanD('Isi alasannya.');
  tutupDialog(); kirim('permintaan.kembali', { id: f.id, cara: 'KEMBALI', alasan: f.a.trim(), item: l }); gambar(); roti('Barang kembali ke stok');
};
function tabBalik() {
  const q = (S.ui.cari || '').toLowerCase(), l = V().prm.filter(p => bisaBalik(p) && (!q || (p.id + ' ' + p.d + ' ' + p.p + ' ' + p.i.map(x => brg(x.k).n).join(' ')).toLowerCase().indexOf(q) >= 0));
  return '<p class="redup">Pilih pengambilan yang barangnya kembali atau yang salah dicatat.</p>' + cariDi('cariAnt', 'Cari barang, divisi, nama, atau nomor...') + (l.length ? tabel(['Tanggal', 'Nomor', 'Divisi', 'Penerima', 'Barang'], l.slice(0, 80).map(p => ({ a: 'aLihat', x: p.id, c: [tgl(tglP(p)), '<b>' + e(nomor(p.id)) + '</b> ' + lDd(p), e(p.d), e(p.p), ringkasItem(p)] }))) : kosong('balik', 'Tidak ada barang keluar yang sesuai.'));
}
AKSI.tabAmb = x => { S.ui.tabAmb = x; S.ui.cari = ''; gambar(); };
HAL.ambil = () => {
  const tb = S.ui.tabAmb || 'catat', kpA = kepala('Pengambilan', '', 'Catat barang yang diambil dadakan, atau kembalikan barang ke stok.') + garisTab('tabAmb', tb, [['catat', 'Catat pengambilan'], ['balik', 'Barang kembali / salah catat']]) + kartuGagal();
  if (tb === 'balik') return isi(kpA + tabBalik(), 'sedang');
  const d = drafAmbil(), l = V().prm.filter(p => p.dd), kini = l.filter(p => p.t === hari());
  const kartu = (x, i) => { const b = brg(x.k); return '<div class="ambr"><div><b>' + e(b.n) + '</b><small id="aK' + i + '">' + ketAmbil(x) + '</small></div>' + angkaIn('aJ', i, x.j, b.s, { k: 'angkaf', l: 'Jumlah ' + b.n }) + '<button class="ikon" data-a="aHapus" data-x="' + i + '" aria-label="Hapus ' + e(b.n) + '">' + ik('buang') + '</button></div>'; };
  return isi(kpA +
    '<div class="kartu form"><div class="bidang"><span>Divisi yang mengambil</span><div class="tiga">' + V().set.divisi.map(x => '<button class="opsi" data-a="aDiv" data-x="' + e(x) + '" aria-pressed="' + (x === d.divisi) + '">' + e(x) + '</button>').join('') + '</div></div>' + segTgl('aTgl', d.tgl, d.item.map(x => x.k)) + bidang('Nama yang mengambil', teksIn('aT', 'penerima', d.penerima, 'Contoh: Rudi')) + '</div>' +
    '<div class="kartu"><div class="baris"><h3>Barang yang diambil</h3>' + (d.item.length ? lencana(d.item.length + ' barang', 'lembut') : '') + '</div>' + d.item.map(kartu).join('') + tombol(ik('tambah') + 'Tambah barang', 'aTambah') + bidang('Catatan (opsional)', teksIn('aT', 'catatan', d.catatan, 'Contoh: diambil jam 10, tamu rombongan')) + '</div>' +
    '<div class="baris"><h3>Riwayat pengambilan dadakan</h3>' + (l.length ? tombol(ik('unduh') + 'Unduh Excel', 'aUnduh', null, 'pas') : '') + '</div>' + (l.length ? '<p class="redup">Hari ini ' + kini.length + ' kali, 45 hari terakhir ' + l.length + ' kali.</p>' + tabel(['Waktu', 'Nomor', 'Divisi', 'Diambil oleh', 'Barang'], l.slice(0, 60).map(p => ({ a: 'aLihat', x: p.id, c: [tgl(p.t) + (p.t === p.w.slice(0, 10) ? ', ' + e(p.w.slice(11)) : '<small>dicatat ' + tgl(p.w.slice(0, 10)) + '</small>'), '<b>' + e(nomor(p.id)) + '</b>', e(p.d), e(p.p), ringkasItem(p)] }))) : kosong('ambil', 'Belum ada pengambilan dadakan yang dicatat.')), 'sedang');
};
AKSI.aTgl = x => { drafAmbil().tgl = x; simpanDraf(); gambar(); }; AKSI.pTgl = x => { S.ui.form.tgl = x; gambar(); };
AKSI.aDiv = x => { drafAmbil().divisi = x; simpanDraf(); gambar(); }; INPUT.aT = (v, k) => { drafAmbil()[k] = v; simpanDraf(); bingkai(); };
AKSI.aTambah = () => pilihBarang('Barang yang diambil', b => !b.x && b.q > 0 && !drafAmbil().item.some(x => x.k === b.k), b => { drafAmbil().item.push({ k: b.k, j: null }); simpanDraf(); gambar(); const i = [...el('layar').querySelectorAll('[data-i=aJ]')].pop(); if (i) i.focus(); });
AKSI.aHapus = i => { drafAmbil().item.splice(+i, 1); simpanDraf(); gambar(); };
INPUT.aJ = (v, i) => { const x = drafAmbil().item[i]; x.j = num(v); el('aK' + i).innerHTML = ketAmbil(x); simpanDraf(); bingkai(); };
BAWAH.ambil = () => { if (S.ui.tabAmb === 'balik') return ''; const d = drafAmbil(); return d.item.length ? tombol('Catat ' + d.item.length + ' barang keluar', 'aSimpan', null, 'utama', !d.divisi || d.penerima.trim().length < 2 || d.item.some(x => !(x.j > 0) || salahAmbil(x))) : ''; };
AKSI.aSimpan = () => { const d = drafAmbil(); kirim('permintaan.dadakan', { tgl: tglA(d.tgl), divisi: d.divisi, penerima: d.penerima.trim(), catatan: d.catatan, item: d.item.map(x => ({ k: x.k, j: x.j })) }); delete S.draf.ambil; simpanDraf(); gambar(); el('layar').scrollTop = 0; roti('Pengambilan dicatat'); };
AKSI.aLihat = id => { const p = V().prm.find(x => x.id === id); if (p) laci(nomor(p.id), rincianPrm(p), bisaBalik(p) ? aksiBalik(p) : '', 'Dicatat ' + tgl(p.w.slice(0, 10)) + ', ' + e(p.w.slice(11))); };
AKSI.aUnduh = () => excel('Pengambilan dadakan ' + hari(), [['Pengambilan dadakan', [['Tanggal', 'Jam', 'Nomor', 'Divisi', 'Diambil oleh', 'Kode', 'Barang', 'Jumlah', 'Satuan', 'Catatan']].concat(V().prm.filter(p => p.dd).flatMap(p => p.i.map(x => [tgl(p.t), p.t === p.w.slice(0, 10) ? p.w.slice(11) : 'dicatat ' + tgl(p.w.slice(0, 10)), p.id, p.d, p.p, x.k, brg(x.k).n, x.x, brg(x.k).s, p.c])))]]);

/* ============================================================
 * BARANG MASUK: TIMBANG, INPUT NOTA, RIWAYAT
 * ============================================================ */
const tabelNota = (l, k) => l.length ? tabel(['Tanggal', 'Nomor', 'Penjual', 'Cara bayar', '>Total', 'Status', 'Pembayaran'], l.map(n => ({ a: 'bukaNota', x: n.id, c: [tgl(n.t), '<b>' + e(n.no) + '</b>', e(n.n), e(n.c), rp(n.tot), '<span class="cipb">' + lSt(n.s) + (n.l ? lencana('Terlambat', 'masalah') : '') + '</span>', lBayar(n)] }))) : kosong('nota', k);
HAL.masukbrg = () => {
  const nt = V().nota.filter(n => n.s === 'DIBELI'), t = S.ui.tabMsk || 'timbang', w = luas(); let h;
  if (t === 'belanja') h = tabBelanja(); else if (t === 'timbang') {
    const pl = w && (nt.find(n => n.id === S.ui.pilNota) || nt[0]); if (pl) S.ui.pilNota = pl.id;
    h = nt.length ? '<div class="kisi2">' + nt.map(n => { const on = pl && pl.id === n.id; return '<button class="kartu rapat' + (on ? ' pil' : '') + '" data-a="' + (w ? 'pilNota' : 'ke') + '" data-x="' + (w ? e(n.id) : 'timbang') + '" data-p="' + e(n.id) + '"><div class="cipb">' + (on ? lencana('Dipilih', 'baik') : lencana('Menunggu')) + '<span class="redup">' + n.i.length + ' barang</span></div><b>' + e(n.n) + '</b><span class="kecil redup">Petugas: ' + e(n.o) + ' · ' + tgl(n.t) + (n.w ? ' ' + n.w.slice(11) : '') + '</span></button>'; }).join('') + '</div>' + (pl ? isiTimbang(pl) + '<div class="aksi" id="tAksi">' + aksiTimbang(pl) + '</div>' : '') : kosong('truk', 'Tidak ada barang yang menunggu ditimbang.');
  } else h = t === 'nota' ? formMasuk() : tabelNota(V().nota.filter(n => n.s !== 'DIBELI'), 'Belum ada barang masuk.');
  return isi(kepala('Barang Masuk') + garisTab('tabMsk', t, [['belanja', 'Daftar belanja', V().blj.filter(b => b.s === 'DIMINTA').length], ['timbang', 'Menunggu ditimbang', nt.length], ['nota', 'Input nota'], ['riwayat', 'Riwayat']]) + kartuGagal() + h, 'lebar');
};
AKSI.tabMsk = x => { S.ui.tabMsk = x; gambar(); el('layar').scrollTop = 0; }; AKSI.pilNota = x => { S.ui.pilNota = x; gambar(); };

/* ---------- Daftar belanja petugas, terlihat oleh admin dan pemilik ---------- */
const stBelanja = b => b.s === 'DIMINTA' ? lencana(b.kirim ? 'Mengirim…' : 'Belum dibeli', 'tunggu') : b.s === 'DITIMBANG' ? lencana('Sudah ditimbang', 'baik') : b.s === 'DIBELI' ? lencana(b.n ? 'Menunggu ditimbang' : 'Sudah dibeli', 'baik') : lSt(b.s);
const rentangBelanja = k => { const h = hari(); return V().blj.filter(b => k === 'besok' ? b.t > h : k === 'lalu' ? b.t < h && b.t >= geser(h, -14) && b.s !== 'DIMINTA' : b.t === h || (b.t < h && b.s === 'DIMINTA')); };
function tabBelanja() {
  const kp = S.ui.kpB || 'ini', l = rentangBelanja(kp), n = f => l.filter(f).length, belum = n(b => b.s === 'DIMINTA'), besok = rentangBelanja('besok').filter(b => b.s === 'DIMINTA').length;
  const cara = b => b.s === 'DIBATALKAN' || b.s === 'TIDAK TERSEDIA' ? (b.cb ? '<small>' + e(b.cb) + '</small>' : '') : b.c ? '<small>' + e(b.c) + '</small>' : '';
  return '<div class="baris" style="flex-wrap:wrap;gap:12px"><p class="redup" style="flex:1 1 260px">Semua yang harus dibelanjakan petugas, dari divisi, produksi, dan gudang.</p><div class="aksi">' + (belum ? tombol('Salin daftar', 'salinBelanja', kp, 'pas') : '') + tombol('Daftarkan sayuran', 'sayurBaru', null, 'pas') + tombol(ik('tambah') + 'Tambah belanja', 'ke', 'belanjabaru', 'utama pas') + '</div></div>' +
    segmen('kpB', kp, [['ini', 'Hari ini'], ['besok', 'Berikutnya' + (besok ? ' (' + besok + ')' : '')], ['lalu', '14 hari terakhir']]) +
    (l.length ? kpi([{ l: 'Belum dibeli', v: belum, s: 'barang' }, { l: 'Sudah dibeli', v: n(b => b.s === 'DIBELI' || b.s === 'DITIMBANG'), s: 'barang' }, { l: 'Tidak tersedia', v: n(b => b.s === 'TIDAK TERSEDIA'), s: 'barang' }, { l: 'Total belanja', v: rp(jml(l, b => b.h || 0)), u: 1 }]) +
      tabel(['Barang', '>Diminta', 'Untuk', 'Diminta oleh', 'Status', '>Dibeli', '>Harga', '>'], l.slice().sort((a, b) => (b.s === 'DIMINTA') - (a.s === 'DIMINTA') || (a.t < b.t ? -1 : a.t > b.t ? 1 : 0)).map(b => { const x = brg(b.k); return { c: ['<b>' + e(x.n) + '</b>' + cara(b), '<span class="utuh">' + nf(b.j) + ' ' + e(x.s) + '</span>', e(untukNama(b.u)), e(b.o || '-') + '<small>' + tgl(b.t) + '</small>', stBelanja(b), b.d ? '<span class="utuh">' + nf(b.d) + ' ' + e(x.s) + '</span>' : '-', b.h ? rp(b.h) : '-', b.s === 'DIMINTA' && !b.kirim ? '<button class="tautan" data-a="batalBlj" data-x="' + e(b.id) + '">Batalkan</button>' : ''] }; }))
      : kosong('belanja', kp === 'ini' ? 'Belum ada yang perlu dibelanjakan hari ini.' : kp === 'besok' ? 'Belum ada belanja untuk hari berikutnya.' : 'Belum ada belanja dalam 14 hari terakhir.'));
}
AKSI.kpB = x => { S.ui.kpB = x; gambar(); };
AKSI.batalBlj = id => { const b = V().blj.find(x => x.id === id); if (b) tanyaAlasan('Batalkan ' + brg(b.k).n, a => { kirim('belanja.batal', { id: id, alasan: a }); gambar(); roti('Dikeluarkan dari daftar belanja'); }, 'Contoh: masih ada sisa kemarin'); };
AKSI.salinBelanja = kp => {
  const l = rentangBelanja(kp).filter(b => b.s === 'DIMINTA'), o = {}; l.forEach(b => { const g = o[b.k] = o[b.k] || { j: 0, u: {} }, n = untukNama(b.u); g.j = bul(g.j + b.j); g.u[n] = bul((g.u[n] || 0) + b.j); });
  const t = 'Daftar belanja ' + (kp === 'ini' ? tgl(hari()) : 'berikutnya') + '\n' + Object.keys(o).map((k, i) => (i + 1) + '. ' + brg(k).n + ' ' + nf(o[k].j) + ' ' + brg(k).s + ' (' + Object.keys(o[k].u).map(n => n + ' ' + nf(o[k].u[n])).join(', ') + ')').join('\n');
  const manual = () => { dialog('Salin daftar belanja', '<div class="masuk"><textarea rows="12" readonly id="fSalin">' + e(t) + '</textarea></div>'); el('fSalin').select(); };
  try { navigator.clipboard.writeText(t).then(() => roti('Daftar disalin. Tempel di WhatsApp.'), manual); } catch (x) { manual(); }
};
/** Satu baris satu barang: nama, satuan. Tanpa satuan berarti kg. */
AKSI.sayurBaru = () => dialog('Daftarkan sayuran', '<p class="redup">Tulis satu barang per baris, lalu koma dan satuannya. Tanpa satuan dianggap kg. Setelah ini staf dapat memintanya lewat Minta barang > Belanja harian.</p><div class="masuk"><textarea id="fSayur" rows="9" placeholder="Kangkung, ikat&#10;Wortel, kg&#10;Tahu putih, papan" aria-label="Daftar sayuran"></textarea></div>' + tempatPesan + tombol('Daftarkan', 'sayurSimpan', null, 'utama'));
AKSI.sayurSimpan = (x, t) => {
  const l = el('fSayur').value.split('\n').map(b => b.trim()).filter(Boolean).map(b => { const m = /^(.*?)\s*[,;\t]\s*([a-z ]+)$/i.exec(b); return { nama: (m ? m[1] : b).trim(), satuan: (m ? m[2] : 'kg').trim().toLowerCase() }; });
  if (!l.length) return pesanD('Tulis minimal satu barang.'); if (l.length > 100) return pesanD('Paling banyak 100 barang sekali simpan.');
  simpan('barang.belanja', { item: l }, t, r => { gambar(); roti(r.baru + ' barang didaftarkan' + (r.lewat.length ? ', ' + r.lewat.length + ' sudah ada' : '')); });
};
const drafTb = () => { const d = S.draf.tb || (S.draf.tb = { t: '', u: 'Kitchen', c: '', i: [] }); if (!d.t || d.t < hari()) d.t = hari(lewatBatas() ? 1 : 0); return d; };
JUDUL.belanjabaru = () => ['Tambah belanja'];
HAL.belanjabaru = () => {
  const d = drafTb();
  return isi(kartuGagal() + '<div class="kartu form"><div class="kisi2">' + bidang('Untuk', pilihIn('tbU', '', d.u, V().set.divisi.concat('Gudang').map(x => [x, x === 'Gudang' ? 'Gudang (disimpan sebagai stok)' : x]))) + '<div class="bidang"><span>Dibutuhkan tanggal</span>' + tglSel('tbT', '', d.t, '', { min: hari(), max: hari(60) }) + '</div></div>' + (tutupBelanja(d.t) ? info('tunggu', 'jam', 'Belanja hari ini sudah ditutup. Pilih tanggal besok.') : '') + bidang('Catatan (opsional)', teksIn('tbC', '', d.c, 'Untuk petugas belanja')) + '</div>' +
    '<div class="kartu"><div class="baris"><h3>' + d.i.length + ' barang</h3>' + tombol(ik('tambah') + 'Tambah barang', 'tbTambah', null, 'pas') + '</div>' + (d.i.length ? d.i.map((x, n) => { const b = brg(x.k); return '<hr class="pisah"><div class="baris"><div style="flex:1;min-width:0"><b>' + e(b.n) + '</b><div class="kecil redup">' + e(b.k) + '</div></div>' + '<div style="width:140px;flex:none">' + angkaIn('tbJ', n, x.j, b.s, { l: 'Jumlah ' + b.n }) + '</div><button class="ikon" data-a="tbHapus" data-x="' + n + '" aria-label="Hapus ' + e(b.n) + '">' + ik('tutup') + '</button></div>'; }).join('') : '<p class="redup">Pilih barang yang perlu dibeli. Sayuran yang belum terdaftar dapat langsung ditambahkan dari kotak cari.</p>') + '</div>');
};
INPUT.tbU = v => { drafTb().u = v; simpanDraf(); }; INPUT.tbT = v => { if (v) { drafTb().t = v; simpanDraf(); gambar(); } }; INPUT.tbC = v => { drafTb().c = v; simpanDraf(); }; INPUT.tbJ = (v, n) => { drafTb().i[n].j = num(v); simpanDraf(); bingkai(); };
AKSI.tbTambah = () => pilihBarang('Tambah barang', b => !b.o && !b.x && !drafTb().i.some(x => x.k === b.k), b => { const d = drafTb(); if (!d.i.some(x => x.k === b.k)) d.i.push({ k: b.k, j: null }); simpanDraf(); gambar(); const f = el('layar').querySelectorAll('[data-i=tbJ]'); if (f.length) f[f.length - 1].focus(); }, 1);
AKSI.tbHapus = n => { drafTb().i.splice(+n, 1); simpanDraf(); gambar(); };
BAWAH.belanjabaru = () => { const d = drafTb(); return tombol('Kirim ' + (d.i.length || '') + ' barang ke petugas belanja', 'tbKirim', null, 'utama', !d.i.length || d.i.some(x => !(x.j > 0)) || tutupBelanja(d.t)); };
AKSI.tbKirim = () => { const d = drafTb(); kirim('belanja.massal', { tanggal: d.t, untuk: d.u, catatan: d.c, item: d.i.map(x => ({ k: x.k, j: x.j })) }); S.ui.tabMsk = 'belanja'; S.ui.kpB = d.t > hari() ? 'besok' : 'ini'; delete S.draf.tb; simpanDraf(); mundur(); roti('Masuk ke daftar belanja'); };

const beliStok = i => bul(i.j * i.f);
function drafTimbang(n) { const k = 'timbang_' + n.id; if (!S.draf[k] || S.draf[k].i.length !== n.i.length) S.draf[k] = { a: '', i: n.i.map(i => ({ k: i.k, tb: null, tl: null, kd: '', tj: null })) }; return S.draf[k]; }
/** Tujuan bawaan mengikuti permintaan. Bila berat kurang, dibagi sebanding; bila lebih, kelebihannya ke gudang. */
function tujuanAuto(i, terima) {
  const m = (i.mt || []).filter(x => x.j > 0), tot = bul(jml(m, x => x.j)), o = [], taruh = (t, j) => { if (!(j > 0)) return; const s = o.find(y => y.t === t.t && y.b === t.b && y.d === t.d); if (s) s.j = bul(s.j + j); else o.push(Object.assign({}, t, { j: j })); };
  if (!tot) return terima > 0 ? [{ t: 'GUDANG', j: terima }] : [];
  let sisa = Math.min(terima, tot);
  m.forEach((x, ix) => { const j = ix === m.length - 1 ? sisa : Math.min(sisa, Math.round(x.j * Math.min(1, terima / tot) * 1000) / 1000); sisa = bul(sisa - j); taruh(/^PRO-/.test(x.u) ? { t: 'PRODUKSI', b: x.u } : x.u === 'Produksi' ? { t: 'PRODUKSI', b: '' } : x.u === 'Gudang' ? { t: 'GUDANG' } : { t: 'DIVISI', d: x.u }, j); });
  taruh({ t: 'GUDANG' }, bul(terima - tot)); return o;
}
const terimaT = x => bul((x.tb || 0) - (x.tl || 0)), tujuanT = (i, x) => x.tj || tujuanAuto(i, terimaT(x)), bedaT = (i, x) => x.tb === null ? 0 : bul(x.tb - beliStok(i));
const labelT = t => t.t === 'DIVISI' ? t.d : t.t === 'PRODUKSI' ? (t.b ? 'Batch ' + t.b : 'Produksi') : 'Gudang';
const lewatT = (i, x) => Math.abs(bedaT(i, x)) > beliStok(i) * V().set.toleransi / 100 + 1e-6;
function salahT(i, x) {
  if (x.tb === null) return 'x'; const t = terimaT(x), l = tujuanT(i, x), s = bul(jml(l, y => y.j || 0)); if (t < 0) return 'Ditolak melebihi hasil timbang'; if (!t) return '';
  if (Math.abs(s - t) > 1e-6) return 'Pembagian ' + nf(s) + ' dari ' + nf(t) + ' ' + brg(i.k).s;
  const p = l.find(y => y.t === 'PRODUKSI' && !batchBuka().some(b => b.id === y.b)); return p ? (p.b ? p.b + ' belum siap menerima bahan. Pilih batch lain.' : 'Pilih batch produksi') : '';
}
const perluA = n => { const d = drafTimbang(n); return n.i.some((i, ix) => d.i[ix].tb !== null && (lewatT(i, d.i[ix]) || d.i[ix].tl > 0)); };
const lBeda = (i, x) => { if (x.tb === null) return lencana('Belum ditimbang'); const b = bedaT(i, x); return Math.abs(b) < 1e-6 ? lencana('Sesuai', 'baik') : lencana('Selisih ' + (b > 0 ? '+' : '') + nf(b) + ' ' + brg(i.k).s, lewatT(i, x) ? 'masalah' : 'tunggu'); };
const hppT = (i, x) => x.tb > 0 && Math.abs(bedaT(i, x)) > 1e-6 ? 'Harga pokok baru: <b>' + rp(i.h / x.tb) + ' per ' + e(brg(i.k).s) + '</b>' : '';
function tujT(i, x) { if (x.tb === null) return '<span class="redup">' + e((i.mt || []).map(m => untukNama(m.u) + ' ' + nf(m.j) + ' ' + brg(i.k).s).join(', ') || 'Gudang') + '</span>'; const s = salahT(i, x); return '<b>' + e(tujuanT(i, x).map(t => labelT(t) + ' ' + nf(t.j) + ' ' + brg(i.k).s).join(', ') || '-') + '</b>' + (s ? '<div class="kecil merahT">' + e(s) + '</div>' : ''); }
function isiTimbang(n) {
  const d = drafTimbang(n), al = '<div class="kartu">' + bidang('Alasan selisih / penolakan', teksIn('tAlasan', '', d.a, 'Contoh: susut air atau kemasan rusak saat diterima...')) + '</div>', bagi = x => '<button class="tombol pas" data-a="bagi" data-x="' + x + '">' + ik('bagi') + 'Bagi tujuan</button>';
  if (luas()) return '<div class="kartu rapatb"><div class="baris"><div><h3>Hasil timbang: ' + e(n.n) + '</h3><span class="redup">Periksa berat aktual dan tentukan tujuan penyimpanan</span></div>' + (n.f ? tombol(ik('kamera') + 'Lihat foto nota', 'lihatFoto', n.f, 'pas') : '') + '</div>' + tabel(['Barang', 'Dibeli', 'Ditimbang', 'Ditolak', 'Selisih', 'Tujuan', 'Kedaluwarsa'], n.i.map((i, x) => { const b = brg(i.k), r = d.i[x], u = '<span class="unit">' + e(b.s) + '</span>'; return { c: ['<b>' + e(b.n) + '</b>', '<b>' + nf(beliStok(i)) + ' ' + e(b.s) + '</b><small>' + rp(i.h) + '</small>', '<div class="selin">' + angkaIn('tTb', x, r.tb, '', { k: 'angka', l: 'Ditimbang ' + b.n }) + u + '</div>', '<div class="selin">' + angkaIn('tTl', x, r.tl, '', { k: 'angka', l: 'Ditolak ' + b.n }) + u + '</div>', '<div id="tS' + x + '">' + lBeda(i, r) + '<small>' + hppT(i, r) + '</small></div>', '<div id="tT' + x + '">' + tujT(i, r) + '</div>' + bagi(x), tglSel('tKd', x, r.kd, 'Tidak ada', { min: hari(), l: 'Kedaluwarsa ' + b.n })] }; })) + '</div>' + al;
  return n.i.map((i, x) => { const b = brg(i.k), r = d.i[x]; return '<div class="kartu"><div class="baris"><h3>' + e(b.n) + '</h3><span id="tL' + x + '">' + lBeda(i, r) + '</span></div><span class="redup">Dibeli ' + nf(beliStok(i)) + ' ' + e(b.s) + ' (' + rp(i.h) + ')</span><div class="dua">' + bidang('Ditimbang', angkaIn('tTb', x, r.tb, b.s, { k: 'jumbo' })) + bidang('Ditolak', angkaIn('tTl', x, r.tl, b.s, { k: 'jumbo' })) + '</div><div id="tH' + x + '">' + (hppT(i, r) ? info('', 'info', hppT(i, r)) : '') + '</div><hr class="pisah"><div class="baris"><div><span class="kecil redup">Tujuan</span><div id="tT' + x + '">' + tujT(i, r) + '</div></div>' + bagi(x) + '</div><div class="bidang"><span>Kedaluwarsa (opsional)</span>' + tglSel('tKd', x, r.kd, 'Tidak ada', { min: hari() }) + '</div></div>'; }).join('') + al;
}
const notaKini = () => V().nota.find(n => n.id === (S.hal === 'timbang' ? S.par : S.ui.pilNota));
function segarT(x) { const n = notaKini(), i = n.i[x], r = drafTimbang(n).i[x], s = (id, h) => { if (el(id)) el(id).innerHTML = h; }; s('tS' + x, lBeda(i, r) + '<small>' + hppT(i, r) + '</small>'); s('tL' + x, lBeda(i, r)); s('tH' + x, hppT(i, r) ? info('', 'info', hppT(i, r)) : ''); s('tT' + x, tujT(i, r)); s('tAksi', aksiTimbang(n)); simpanDraf(); bingkai(); }
INPUT.tTb = (v, x) => { const r = drafTimbang(notaKini()).i[x]; r.tb = num(v); r.tj = null; segarT(x); };
INPUT.tTl = (v, x) => { const r = drafTimbang(notaKini()).i[x]; r.tl = num(v); r.tj = null; segarT(x); };
INPUT.tKd = (v, x) => { drafTimbang(notaKini()).i[x].kd = v; simpanDraf(); gambar(); };
INPUT.tAlasan = v => { const n = notaKini(); drafTimbang(n).a = v; simpanDraf(); if (el('tAksi')) el('tAksi').innerHTML = aksiTimbang(n); bingkai(); };
const siapT = n => { const d = drafTimbang(n); return n.i.every((i, x) => !salahT(i, d.i[x])) && (!perluA(n) || d.a.trim().length > 2); };
const aksiTimbang = n => (perluA(n) && drafTimbang(n).a.trim().length < 3 ? '<span class="kecil redup" style="flex:1">Isi alasan selisih untuk menyimpan</span>' : '') + tombol(ik('cek') + 'Simpan hasil timbang', 'simpanTimbang', n.id, 'utama', n.kirim || !siapT(n));
JUDUL.timbang = id => { const n = V().nota.find(x => x.id === id); return [n ? n.n : 'Timbang barang', lencana('Timbang', 'lembut')]; };
HAL.timbang = id => { const n = V().nota.find(x => x.id === id); return n && n.s === 'DIBELI' ? isi((n.f ? tombol(ik('kamera') + 'Lihat foto nota', 'lihatFoto', n.f) : '') + isiTimbang(n)) : isi(kosong('beres', 'Nota ini sudah ditimbang.', tombol('Kembali', 'mundur', null, 'pas'))); };
BAWAH.timbang = id => { const n = V().nota.find(x => x.id === id); return n && n.s === 'DIBELI' ? '<div>' + aksiTimbang(n) + '</div>' : ''; };
AKSI.simpanTimbang = id => {
  const n = V().nota.find(x => x.id === id), d = drafTimbang(n);
  kirim('nota.timbang', { id: id, alasan: d.a, item: n.i.map((i, x) => ({ k: i.k, timbang: d.i[x].tb, tolak: d.i[x].tl || 0, kedaluwarsa: d.i[x].kd, tujuan: terimaT(d.i[x]) > 0 ? tujuanT(i, d.i[x]) : [] })) });
  delete S.draf['timbang_' + id]; simpanDraf(); S.ui.pilNota = null; if (S.hal === 'timbang') mundur(); else gambar(); roti('Hasil timbang disimpan');
};
const batchBuka = () => V().bch.filter(b => b.v === 'PROSES' && b.h === 'BAHAN' && !b.kirim);
const opsiTujuan = () => [['G', 'Gudang']].concat(V().set.divisi.map(d => ['D' + d, d]), batchBuka().map(b => ['P' + b.id, b.id + ' · ' + brg(b.k).n]));
const keT = v => v[0] === 'D' ? { t: 'DIVISI', d: v.slice(1) } : v[0] === 'P' ? { t: 'PRODUKSI', b: v.slice(1) } : { t: 'GUDANG' }, dariT = t => t.t === 'DIVISI' ? 'D' + t.d : t.t === 'PRODUKSI' ? 'P' + t.b : 'G';
AKSI.bagi = x => { const n = notaKini(), i = n.i[x], r = drafTimbang(n).i[x]; if (r.tb === null) return roti('Isi hasil timbang dulu.', 1); S.ui.fbg = { x: +x, l: tujuanT(i, r).map(t => Object.assign({}, t)) }; gambarBagi(); };
function gambarBagi() {
  const n = notaKini(), f = S.ui.fbg, b = brg(n.i[f.x].k), t = terimaT(drafTimbang(n).i[f.x]);
  dialog('Bagi ' + b.n, br('Diterima', nf(t) + ' ' + e(b.s)) + f.l.map((y, ix) => { const o = opsiTujuan(), v = dariT(y); if (!o.some(z => z[0] === v)) o.unshift([v, y.b ? y.b + ' (belum siap)' : 'Pilih batch produksi']); return '<div class="selin">' + pilihIn('bgT', ix, v, o) + angkaIn('bgJ', ix, y.j, '', { k: 'angka', l: 'Jumlah' }) + '<button class="ikon" data-a="bgHapus" data-x="' + ix + '" aria-label="Hapus tujuan">' + ik('tutup') + '</button></div>'; }).join('') + tombol('+ Tambah tujuan', 'bgTambah') + tempatPesan + tombol('Pakai pembagian ini', 'bgPakai', null, 'utama'));
}
INPUT.bgT = (v, x) => { const l = S.ui.fbg.l; l[x] = Object.assign(keT(v), { j: l[x].j }); }; INPUT.bgJ = (v, x) => { S.ui.fbg.l[x].j = num(v); };
AKSI.bgHapus = x => { S.ui.fbg.l.splice(+x, 1); gambarBagi(); };
AKSI.bgTambah = () => { const f = S.ui.fbg, t = terimaT(drafTimbang(notaKini()).i[f.x]); f.l.push({ t: 'GUDANG', j: Math.max(0, bul(t - jml(f.l, y => y.j || 0))) || null }); gambarBagi(); };
AKSI.bgPakai = () => { const n = notaKini(), f = S.ui.fbg, r = Object.assign({}, drafTimbang(n).i[f.x], { tj: f.l.filter(y => y.j) }), s = salahT(n.i[f.x], r); if (s) return pesanD(s + '.'); drafTimbang(n).i[f.x].tj = r.tj; tutupDialog(); segarT(f.x); };

/* ---------- Input nota oleh admin ---------- */
const barisM = () => ({ k: '', j: null, f: 1, h: null, t: 'G', kd: '' });
const drafMasuk = () => S.draf.masuk || (S.draf.masuk = { penjual: '', tanggalNota: hari(), nomor: '', cara: 'TEMPO', jatuhTempo: '', foto: '', item: [barisM()] });
const gandaM = d => d.nomor.trim() && V().nota.find(n => n.n.toLowerCase() === d.penjual.trim().toLowerCase() && n.no.toLowerCase() === d.nomor.trim().toLowerCase());
const bannerGanda = g => g ? '<div class="info tunggu">' + ik('awas') + '<div style="flex:1">Peringatan duplikat: ' + e(g.n) + ' dengan nomor bukti ' + e(g.no) + ' sudah pernah dicatat pada ' + tgl(g.t) + '.</div><button class="tombol pas" data-a="bukaNota" data-x="' + e(g.id) + '">Lihat nota lama</button></div>' : '';
function formMasuk() {
  const d = drafMasuk();
  return '<div id="mGanda">' + bannerGanda(gandaM(d)) + '</div><div class="kartu form"><h3>Informasi nota</h3><div class="kisi3">' + bidang('Supplier / penjual', penjualIn('mPenjual', d.penjual)) + '<div class="bidang"><span>Tanggal nota</span>' + tglSel('mTgl', 'tanggalNota', d.tanggalNota, '', { max: hari(), l: 'Tanggal nota' }) + '</div>' + bidang('Nomor bukti', teksIn('mNomor', '', d.nomor, 'Contoh: INV-2027-088')) + bidang('Cara bayar', pilihIn('mCara', '', d.cara, [['TEMPO', 'Tempo'], ['TRANSFER', 'Transfer'], ['KAS', 'Kas kecil']])) + (d.cara === 'TEMPO' ? '<div class="bidang"><span>Jatuh tempo</span>' + tglSel('mTgl', 'jatuhTempo', d.jatuhTempo, 'Pilih jatuh tempo', { min: d.tanggalNota }) + '</div>' : '') + '</div>' + fotoIn('mFoto', d.foto, 'Unggah foto nota (wajib)') + '</div>' +
    '<div class="kartu rapatb"><div class="baris"><h3>Daftar barang</h3><span class="redup">' + d.item.filter(x => x.k).length + ' barang</span></div>' + tabel(['Barang', 'Jumlah', 'Isi per satuan', 'Harga per unit', '>Subtotal', 'Tujuan', 'Kedaluwarsa', '>'], d.item.map((x, i) => { const b = x.k && brg(x.k); return { c: ['<button class="masuk" data-a="mBarang" data-x="' + i + '"><span style="flex:1">' + (b ? e(b.n) : '<span class="redup">Pilih barang</span>') + '</span>' + ik('buka') + '</button>', angkaIn('mJ', i, x.j, '', { k: 'angka', l: 'Jumlah' }), angkaIn('mF', i, x.f, b ? b.s : '', { k: 'angkaf', l: 'Isi per satuan' }), uangIn('mH', i, x.h, 'angkah', 'Harga per unit'), '<b id="mS' + i + '">' + rp((x.j || 0) * (x.h || 0)) + '</b>', pilihIn('mTj', i, x.t, opsiTujuan()), tglSel('mKd', i, x.kd, 'Tidak ada', { min: hari() }), '<button class="ikon" data-a="mHapus" data-x="' + i + '" aria-label="Hapus baris">' + ik('buang') + '</button>'] }; })) + '<div>' + tombol('+ Tambah barang', 'mTambah', null, 'pas') + '</div><p class="kecil redup">Isi per satuan: misalnya 1 sak beras berisi 25 kg, tulis 25.</p></div>';
}
const segarM = i => { const d = drafMasuk(); if (i !== undefined && el('mS' + i)) el('mS' + i).textContent = rp((d.item[i].j || 0) * (d.item[i].h || 0)); if (el('mGanda')) el('mGanda').innerHTML = bannerGanda(gandaM(d)); simpanDraf(); bingkai(); };
INPUT.mPenjual = v => { const d = drafMasuk(), x = vendorCocok(v); d.penjual = v; if (x && x.tp && !d.jatuhTempo) { d.jatuhTempo = geser(d.tanggalNota, x.tp); S.basi = true; } segarM(); };
INPUT.mNomor = v => { drafMasuk().nomor = v; segarM(); }; INPUT.mTgl = (v, k) => { if (!v) return; drafMasuk()[k] = v; simpanDraf(); gambar(); };
INPUT.mCara = v => { drafMasuk().cara = v; simpanDraf(); lepasFokus(); gambar(); }; INPUT.mFoto = (v, x, t) => bacaFoto(t, f => { drafMasuk().foto = f; simpanDraf(); gambar(); });
INPUT.mJ = (v, i) => { drafMasuk().item[i].j = num(v); segarM(i); }; INPUT.mF = (v, i) => { drafMasuk().item[i].f = num(v); segarM(i); }; INPUT.mH = (v, i) => { drafMasuk().item[i].h = digit(v); segarM(i); };
INPUT.mTj = (v, i) => { drafMasuk().item[i].t = v; simpanDraf(); }; INPUT.mKd = (v, i) => { drafMasuk().item[i].kd = v; simpanDraf(); gambar(); };
AKSI.mBarang = i => pilihBarang('Pilih barang', b => !b.o && !b.x && !drafMasuk().item.some((x, j) => x.k === b.k && j !== +i), b => { drafMasuk().item[i].k = b.k; simpanDraf(); gambar(); }, 1);
AKSI.mTambah = () => { drafMasuk().item.push(barisM()); simpanDraf(); gambar(); };
AKSI.mHapus = i => { const d = drafMasuk(); d.item.splice(+i, 1); if (!d.item.length) d.item.push(barisM()); simpanDraf(); gambar(); };
BAWAH.masukbrg = () => { if (S.ui.tabMsk !== 'nota') return ''; const d = drafMasuk(), siap = d.item.every(x => x.k && x.j > 0 && x.f > 0 && x.h !== null) && d.penjual.trim().length > 1 && d.nomor.trim() && d.foto && (d.cara !== 'TEMPO' || d.jatuhTempo); return '<div class="ringkas"><span class="redup">Total nota</span> <b class="besar">' + rp(jml(d.item, x => (x.j || 0) * (x.h || 0))) + '</b></div>' + tombol('Simpan barang masuk', 'mSimpan', null, 'utama', !siap); };
AKSI.mSimpan = () => {
  const d = drafMasuk(), nol = d.item.filter(y => y.h === 0), g = gandaM(d);
  const jalan = () => { kirim('nota.masuk', { penjual: d.penjual.trim(), tanggalNota: d.tanggalNota, nomor: d.nomor.trim(), jenis: 'NOTA', cara: d.cara, jatuhTempo: d.jatuhTempo, foto: d.foto, yakinNol: nol.length ? 1 : 0, yakinGanda: g ? 1 : 0, item: d.item.map(y => ({ k: y.k, j: y.j, f: y.f, h: y.h, kd: y.kd, tujuan: keT(y.t) })) }); delete S.draf.masuk; simpanDraf(); S.ui.tabMsk = 'riwayat'; gambar(); roti('Barang masuk dicatat'); };
  const cekNol = () => nol.length ? tanya('Konfirmasi harga nol', 'Barang ' + e(nol.map(y => brg(y.k).n).join(', ')) + ' memiliki harga Rp 0. Pastikan ini barang bonus atau sampel sebelum menyimpan.', 'Ya, simpan harga Rp 0', jalan, 'Periksa lagi') : jalan();
  if (g) tanya('Nota sudah pernah dicatat', e(g.n) + ' nomor ' + e(g.no) + ' tercatat pada ' + tgl(g.t) + '. Simpan sebagai nota baru?', 'Tetap simpan', cekNol); else cekNol();
};

/* ============================================================
 * STOK BARANG, MASTER, OLAHAN
 * ============================================================ */
const stokProduksi = HAL.stok;
HAL.stok = () => {
  if (!kelola()) return stokProduksi(); const f = S.ui.fs || (S.ui.fs = { c: '', r: '', s: '' }), rak = [...new Set(V().brg.filter(b => !b.o).map(b => b.r).filter(Boolean))].sort();
  return isi(kepala('Stok Barang', '<div class="unduh">' + tombol(ik('gudang') + 'Stok awal', 'ke', 'awal', 'pas') + tombol(ik('belanja') + 'Ajukan belanja', 'ke', 'massal', 'pas') + tombol(ik('tambah') + 'Tambah barang', 'ke', 'barang', 'utama pas') + '</div>', 'Pantau ketersediaan, stok bebas, dan nilai persediaan') + '<div class="saring">' + cariIn('cariStokK', S.ui.cari) + pilihIn('fs', 'c', f.c, [['', 'Semua kategori']].concat(Object.keys(V().set.kat).filter(k => k !== 'HP').map(k => [k, katNama(k)]))) + pilihIn('fs', 'r', f.r, [['', 'Semua rak']].concat(rak.map(r => [r, r]))) + pilihIn('fs', 's', f.s, [['', 'Semua status'], ['habis', 'Habis'], ['menipis', 'Menipis atau habis'], ['harga', 'Tanpa harga'], ['langsung', 'Jalur langsung'], ['nonaktif', 'Nonaktif']]) + '</div><div id="daftar">' + tabelStok() + '</div>', 'lebar');
};
function tabelStok() {
  const f = S.ui.fs, q = (S.ui.cari || '').trim().toLowerCase(), cek = { habis: b => b.q <= 0 && !b.l, menipis: b => !b.l && b.m > 0 && b.q <= b.m, harga: tanpaHarga, langsung: b => b.l, nonaktif: b => b.x };
  const l = V().brg.filter(b => !b.o && cocok(b, q) && (!f.c || b.c === f.c) && (!f.r || b.r === f.r) && (f.s === 'nonaktif' || !b.x) && (!f.s || cek[f.s](b)));
  if (!l.length) return kosong('nihil', 'Tidak ada barang yang sesuai.', tombol('Atur ulang pencarian', 'hapusCariS', null, 'pas'));
  return tabel(['Kode', 'Nama barang', 'Rak', '>Stok', '>Stok bebas', '>Minimum', '>Nilai', 'Status'], l.map(b => ({ a: 'bukaBarang', x: b.k, c: ['<b>' + e(b.k) + '</b>', '<b>' + e(b.n) + '</b>', e(b.r || '-'), '<b>' + nf(b.q) + ' ' + e(b.s) + '</b>', nf(b.b) + ' ' + e(b.s), b.l ? '-' : nf(b.m) + ' ' + e(b.s), tanpaHarga(b) ? '<span class="merahT">Belum ada harga</span>' : rp(b.v), b.x ? lencana('Nonaktif') : b.l && b.q <= 0 ? lencana('Langsung', 'lembut') : stStok(b)] })), { kaki: ['Total', l.length + ' barang', '', '', '', '', rp(jml(l, b => b.v)), ''] });
}
INPUT.cariStokK = v => { S.ui.cari = v; el('daftar').innerHTML = tabelStok(); tandaCari(v); }; INPUT.fs = (v, k) => { S.ui.fs[k] = v; el('daftar').innerHTML = tabelStok(); }; AKSI.hapusCariS = () => { S.ui.cari = ''; S.ui.fs = null; gambar(); };
AKSI.bukaBarang = (k, t, tab) => {
  const b = brg(k); let h; tab = tab || 'rinci';
  if (tab === 'rinci') h = '<div class="dua"><div class="kotak"><span class="redup">Stok fisik</span><b class="besar">' + nf(b.q) + ' ' + e(b.s) + '</b></div><div class="kotak"><span class="redup">Stok bebas</span><b class="besar">' + nf(b.b) + ' ' + e(b.s) + '</b></div></div>' + br('Kategori', e(katNama(b.c))) + br('Kelompok', e(b.g)) + br('Lokasi rak', e(b.r || '-')) + br('Batas minimum', nf(b.m) + ' ' + e(b.s)) + br('Harga rata-rata', tanpaHarga(b) ? 'Belum ada' : rp(b.h) + ' / ' + e(b.s)) + br('Total nilai', rp(b.v)) + br('Jalur', b.l ? 'Langsung' : 'Gudang') + br('Frekuensi hitung', e(b.f)) + (!b.l && b.m > 0 && b.q <= b.m ? info(b.q > 0 ? 'tunggu' : 'masalah', 'awas', '<b>Perhatian stok</b>' + (b.q > 0 ? 'Stok di bawah atau sama dengan batas minimum (' + nf(b.m) + ' ' + e(b.s) + ').' : 'Stok habis.') + ' Segera ' + (b.o ? 'jadwalkan produksi.' : 'ajukan pembelian ulang.')) : '') + (tanpaHarga(b) ? info('tunggu', 'awas', 'Harga awal belum diisi, jadi nilai barang ini belum masuk ke total.') : '');
  else { const L = lapKini(); h = pilihIn('perB', k, pilihP(), daftarP()) + (L ? mutasi(L, k) : muatLap); }
  laci(b.n, garisTab('tabB', tab, [['rinci', 'Rincian'], ['mutasi', 'Mutasi']], k) + h, tombol('Ubah', 'ubahBarang', k) + tombol('Hitung fisik', 'hitungSatu', k) + (b.o ? '' : tombol('Ajukan belanja', 'ajukanBelanja', k, 'utama')), e(k) + ' ' + (b.l && b.q <= 0 ? '' : stStok(b)));
  if (tab === 'mutasi' && !lapKini()) S.laciUlang = () => AKSI.bukaBarang(k, null, 'mutasi');
};
AKSI.tabB = (x, t) => AKSI.bukaBarang(t.dataset.p, null, x); INPUT.perB = (v, k) => { S.ui.per = v; AKSI.bukaBarang(k, null, 'mutasi'); };
function mutasi(L, k) {
  const b = brg(k), a = L.awal[k] || [0, 0]; let q = a[0]; const l = L.baris.filter(r => r[2] === k).map(r => { q = bul(q + (MASUK[r[1]] ? r[3] : -r[3])); return [r, q]; });
  return '<div class="kotak">' + br('Saldo awal periode', nf(a[0]) + ' ' + e(b.s)) + (l.length ? l.map(x => { const m = MASUK[x[0][1]]; return '<hr class="pisah"><div class="baris"><div><b>' + jenisB(x[0]) + (x[0][5] ? ' · ' + e(x[0][5]) : '') + '</b><div class="kecil redup">' + tgl(x[0][0]) + ' · ' + e(x[0][6] || '-') + '</div></div><div class="kanan"><b' + (m ? ' style="color:var(--utama)"' : '') + '>' + (m ? '+' : '-') + nf(x[0][3]) + '</b><div class="kecil redup">sisa ' + nf(x[1]) + '</div></div></div>'; }).join('') : '<hr class="pisah"><span class="redup">Tidak ada mutasi pada periode ini.</span>') + '</div>';
}
AKSI.ajukanBelanja = k => { const b = brg(k), f = S.ui.fab = { k: k, j: Math.max(1, Math.ceil(b.m * 2 - b.q)), t: hari(lewatBatas() ? 1 : 0), c: '' }; dialog('Ajukan belanja', '<p><b>' + e(b.n) + '</b><br><span class="redup">Masuk ke daftar petugas belanja, tujuan Gudang.</span></p>' + bidang('Jumlah', angkaIn('fab', 'j', f.j, b.s, { k: 'jumbo' })) + '<div class="bidang"><span>Dibutuhkan tanggal</span>' + tglIn('fabT', f.t) + '</div>' + bidang('Catatan (opsional)', teksIn('fab', 'c', '', 'Contoh: merek yang biasa')) + tempatPesan + tombol('Masukkan ke daftar belanja', 'kirimAjukan', null, 'utama')); };
INPUT.fab = (v, k) => { S.ui.fab[k] = k === 'j' ? num(v) : v; }; INPUT.fabT = (v, x, t) => { if (!v) return; S.ui.fab.t = v; t.parentNode.querySelector('.k').textContent = tgl(v); };
AKSI.kirimAjukan = () => { const f = S.ui.fab; if (!(f.j > 0)) return pesanD('Isi jumlahnya.'); if (tutupBelanja(f.t)) return pesanD('Belanja hari ini sudah ditutup. Pilih tanggal besok.'); tutupDialog(); kirim('belanja.minta', { tanggal: f.t, k: f.k, j: f.j, catatan: f.c }); roti('Masuk ke daftar belanja'); };
/* ---------- Ajukan belanja sekaligus ---------- */
const drafMassal = () => { const d = S.draf.massal || (S.draf.massal = { t: '', i: {}, c: '' }); if (!d.t || d.t < hari()) d.t = hari(lewatBatas() ? 1 : 0); return d; };
const saranBeli = b => Math.max(1, Math.ceil(b.m * 2 - b.q));
const sedangBeli = () => { const o = {}; V().blj.forEach(b => { if ((b.s === 'DIMINTA' || b.s === 'DIBELI') && b.u === 'Gudang') o[b.k] = bul((o[b.k] || 0) + b.j); }); return o; };
const calonMassal = () => { const d = drafMassal(), m = menipis().filter(b => !b.o); return m.concat(Object.keys(d.i).map(brg).filter(b => b.s && !m.some(x => x.k === b.k))); };
JUDUL.massal = () => ['Ajukan belanja'];
HAL.massal = () => {
  const d = drafMassal(), sb = sedangBeli(), f = S.ui.mf || '', q = (S.ui.cari || '').toLowerCase(), sem = calonMassal(), l = sem.filter(b => (d.i[b.k] !== undefined && !q) || ((f !== 'habis' || b.q <= 0) && cocok(b, q))), bebas = l.filter(b => !sb[b.k]), penuh = bebas.length && bebas.every(b => d.i[b.k] !== undefined);
  const baris = b => { const on = d.i[b.k] !== undefined, sd = sb[b.k]; return '<div class="ambr msl"><button class="lbr" data-a="mslPilih" data-x="' + e(b.k) + '" aria-pressed="' + on + '"' + (sd && !on ? ' disabled' : '') + '><i class="cek' + (on ? ' on' : '') + '">' + (on ? ik('cek') : '') + '</i><span><b>' + e(b.n) + '</b><small>' + (b.q <= 0 ? '<span class="merahT">Habis</span>' : 'Stok ' + nf(b.q) + ' ' + e(b.s)) + ' · minimum ' + nf(b.m) + (sd ? ' · <b>sedang dibelanjakan ' + nf(sd) + '</b>' : '') + '</small></span></button>' + (on ? angkaIn('mslJ', b.k, d.i[b.k], b.s, { k: 'angkaf', l: 'Jumlah ' + b.n }) : '<span class="kecil redup kanan">' + (sd ? '' : 'Saran ' + nf(saranBeli(b)) + ' ' + e(b.s)) + '</span>') + '</div>'; };
  return isi(kartuGagal() + '<p class="redup">Centang barang yang mau dibeli. Jumlah disarankan sampai dua kali stok minimum dan bisa diubah.</p><div class="kartu form"><div class="kisi2"><div class="bidang"><span>Dibutuhkan tanggal</span>' + tglSel('mslT', '', d.t, '', { min: hari(), max: hari(60) }) + '</div>' + bidang('Catatan (opsional)', teksIn('mslC', '', d.c, 'Untuk petugas belanja')) + '</div>' + (tutupBelanja(d.t) ? info('tunggu', 'jam', 'Belanja hari ini sudah ditutup. Pilih tanggal besok.') : '') + '</div>' + cariDi('cariAnt', 'Cari nama atau kode...') + segmen('mslF', f, [['', 'Menipis dan habis'], ['habis', 'Habis saja']]) + '<div class="kartu"><div class="baris"><h3>' + l.length + ' barang</h3>' + (bebas.length ? '<button class="tautan" data-a="mslSemua">' + (penuh ? 'Batalkan semua' : 'Pilih semua') + '</button>' : '') + '</div>' + (l.length ? l.map(baris).join('') : '<p class="redup">Tidak ada barang yang menipis.</p>') + tombol(ik('tambah') + 'Tambah barang lain', 'mslLain') + '</div>', 'sedang');
};
AKSI.mslF = x => { S.ui.mf = x; gambar(); }; INPUT.mslT = v => { if (v) drafMassal().t = v; simpanDraf(); gambar(); }; INPUT.mslC = v => { drafMassal().c = v; simpanDraf(); }; INPUT.mslJ = (v, k) => { drafMassal().i[k] = num(v); simpanDraf(); bingkai(); };
AKSI.mslPilih = k => { const d = drafMassal(); if (d.i[k] !== undefined) delete d.i[k]; else d.i[k] = saranBeli(brg(k)); simpanDraf(); gambar(); };
AKSI.mslSemua = () => { const d = drafMassal(), sb = sedangBeli(), q = (S.ui.cari || '').toLowerCase(), l = calonMassal().filter(b => !sb[b.k] && (S.ui.mf !== 'habis' || b.q <= 0) && cocok(b, q)), s = l.every(b => d.i[b.k] !== undefined); l.forEach(b => { if (s) delete d.i[b.k]; else if (d.i[b.k] === undefined) d.i[b.k] = saranBeli(b); }); simpanDraf(); gambar(); };
AKSI.mslLain = () => pilihBarang('Tambah barang lain', b => !b.o && !b.x && drafMassal().i[b.k] === undefined, b => { drafMassal().i[b.k] = saranBeli(b); simpanDraf(); gambar(); });
BAWAH.massal = () => { const d = drafMassal(), k = Object.keys(d.i); return k.length ? tombol('Kirim ' + k.length + ' barang ke petugas belanja', 'mslKirim', null, 'utama', k.length > 150 || k.some(x => !(d.i[x] > 0)) || tutupBelanja(d.t)) : ''; };
AKSI.mslKirim = () => { const d = drafMassal(), k = Object.keys(d.i); kirim('belanja.massal', { tanggal: d.t, catatan: d.c, item: k.map(x => ({ k: x, j: d.i[x] })) }); delete S.draf.massal; simpanDraf(); mundur(); roti(k.length + ' barang masuk daftar belanja'); };
AKSI.ubahBarang = k => { tutupDialog(); S.ui.fbr = null; ke('barang', k); }; AKSI.hitungSatu = k => { tutupDialog(); if (!bisaHitung(brg(k))) return roti(brg(k).n + ' masih menunggu persetujuan opname sebelumnya.', 1); S.ui.hitung = { j: brg(k).n, k: [k] }; ke('hitung'); };

const SATUAN = ['pcs', 'kg', 'liter', 'pak', 'dus', 'botol', 'kaleng', 'unit', 'jeriken', 'ember', 'galon', 'roll', 'karung', 'rim', 'set'];
JUDUL.barang = k => [k ? 'Ubah barang' : 'Tambah barang'];
HAL.barang = k => {
  const b = k && brg(k), id = k || 'baru'; if (!S.ui.fbr || S.ui.fbr.id !== id) S.ui.fbr = b ? { id: id, kode: k, nama: b.n, kategori: b.c, kelompok: b.g, satuan: b.s, minimum: b.m, lokasi: b.r, jalur: b.l ? 'Langsung' : 'Gudang', frekuensi: b.f, persen: b.pp || '', aktif: !b.x } : { id: id, nama: '', kategori: '', kelompok: 'Habis pakai', satuan: '', minimum: 0, lokasi: '', jalur: 'Gudang', frekuensi: 'Bulanan', persen: '', aktif: true };
  const f = S.ui.fbr, kc = b && b.kc, mati = h => kc ? h.replace(/<(input|select)/g, '<$1 disabled') : h, no = b ? k : f.kategori ? f.kategori + '-' + String(V().brg.reduce((m, x) => x.k.indexOf(f.kategori + '-') === 0 ? Math.max(m, +x.k.slice(f.kategori.length + 1) || 0) : m, 0) + 1).padStart(3, '0') : 'Pilih kategori';
  return isi('<div class="kartu form">' + (kc ? info('tunggu', 'kunci', 'Barang ini sudah dipakai dalam closing. Hanya stok minimum, jalur, frekuensi hitung, dan persentase yang dapat diubah.') : '') + '<div class="kisi2">' + bidang('Kode barang (otomatis)', '<div class="masuk mati"><b>' + e(no) + '</b></div>') + mati(bidang('Nama barang', teksIn('fbr', 'nama', f.nama, 'Contoh: Beras Pandan Wangi 25kg'))) + '</div><div class="kisi3">' + (b ? bidang('Kategori', '<div class="masuk mati">' + e(katNama(f.kategori)) + '</div>') : bidang('Kategori', pilihIn('fbr', 'kategori', f.kategori, [['', 'Pilih kategori']].concat(Object.keys(V().set.kat).map(c => [c, c + ' - ' + katNama(c)]))))) + mati(bidang('Kelompok', pilihIn('fbr', 'kelompok', f.kelompok, [['Habis pakai', 'Habis pakai'], ['Perlengkapan', 'Perlengkapan']]))) + mati(bidang('Satuan', pilihIn('fbr', 'satuan', f.satuan, [['', 'Pilih satuan']].concat([...new Set(SATUAN.concat(f.satuan || []))].map(s => [s, s]))))) + '</div><div class="kisi2">' + bidang('Stok minimum', angkaIn('fbr', 'minimum', f.minimum, f.satuan)) + mati(bidang('Lokasi rak', teksIn('fbr', 'lokasi', f.lokasi, 'Contoh: BM 1'))) + '<div class="bidang"><span>Jalur</span>' + segmen('fbrJ', f.jalur, [['Gudang', 'Gudang'], ['Langsung', 'Langsung']]) + '</div><div class="bidang"><span>Frekuensi hitung</span>' + segmen('fbrF', f.frekuensi, [['Harian', 'Harian'], ['Mingguan', 'Mingguan'], ['Bulanan', 'Bulanan']]) + '</div>' + bidang('Persentase laporan harian', pilihIn('fbr', 'persen', f.persen, [['', 'Ikut kategori'], ['YA', 'Selalu dihitung'], ['TIDAK', 'Tidak dihitung']])) + '</div>' + (b && !kc ? '<button class="menu" data-a="fbrA" role="switch" aria-checked="' + f.aktif + '"><span>Barang aktif</span><i class="saklar"></i></button>' : '') + '<p class="kecil redup">Jalur Langsung untuk sayuran, bumbu segar, ayam, dan daging yang dibeli harian. Barang ini tidak masuk peringatan stok.</p>' + tempatPesan + aksi(tombol('Batal', 'mundur'), tombol('Simpan barang', 'simpanBarang', null, 'utama')) + '</div>', 'sedang');
};
INPUT.fbr = (v, k) => { S.ui.fbr[k] = k === 'minimum' ? num(v) || 0 : v; if (k === 'kategori') { lepasFokus(); gambar(); } };
AKSI.fbrJ = x => { S.ui.fbr.jalur = x; gambar(); }; AKSI.fbrF = x => { S.ui.fbr.frekuensi = x; gambar(); }; AKSI.fbrA = () => { S.ui.fbr.aktif = !S.ui.fbr.aktif; gambar(); };
AKSI.simpanBarang = (x, t) => { const f = S.ui.fbr; if (f.nama.trim().length < 2) return pesanD('Isi nama barang.'); if (!f.kategori) return pesanD('Pilih kategori.'); if (!f.satuan) return pesanD('Pilih satuan.'); simpan('barang.simpan', f, t, r => { S.ui.fbr = null; if (S.hal === 'barang') mundur(); roti('Barang ' + r.ref + ' tersimpan'); }); };

/** Mutasi olahan: a awal, m masuk, k keluar, p dipakai produksi, w waste, c koreksi, q sisa, v nilai */
function hitungOlahan(L) {
  const o = {}; V().brg.filter(b => b.o).forEach(b => { const a = L.awal[b.k] || [0, 0]; o[b.k] = { b: b, a: a[0], m: 0, k: 0, p: 0, w: 0, c: 0, q: a[0], v: a[1] }; });
  L.baris.forEach(r => {
    const x = o[r[2]]; if (!x) return; const t = MASUK[r[1]] ? 1 : -1; x.q = bul(x.q + t * r[3]); x.v += t * r[4];
    if (r[1] === 'AWAL') x.a = bul(x.a + r[3]); else if (r[1] === 'KELUAR' || r[1] === 'KEMBALI') x.k = bul(x.k - t * r[3]); else if (r[1] === 'PROD-KELUAR') x.p = bul(x.p + r[3]); else if (r[9]) x.w = bul(x.w + r[3]); else if (/^KOREKSI/.test(r[1])) x.c = bul(x.c + t * r[3]); else x.m = bul(x.m + r[3]);
  });
  return Object.values(o);
}
const saringO = L => { const s = S.ui.so || '', q = (S.ui.cari || '').trim().toLowerCase(); return hitungOlahan(L).filter(x => cocok(x.b, q) && (!s || (s === 'habis' ? x.q <= 0 : s === 'menipis' ? x.q > 0 && x.b.m > 0 && x.q <= x.b.m : x.q > 0))); };
const tabelO = l => l.length ? tabel(['Barang', '>Stok awal', '>Masuk', '>Keluar', '>Dipakai produksi', '>Waste', '>Koreksi', '>Sisa', '>Nominal'], l.map(x => ({ a: 'bukaOlahan', x: x.b.k, c: ['<b>' + e(x.b.n) + '</b><small>' + e(x.b.k) + '</small>', nf(x.a), x.m ? '<b style="color:var(--utama)">' + nf(x.m) + '</b>' : '0', nf(x.k), nf(x.p), x.w ? '<span class="merahT">' + nf(x.w) + '</span>' : '0', nf(x.c), '<b>' + nf(x.q) + ' ' + e(x.b.s) + '</b>', x.q > 0 && !x.v ? 'Belum ada harga' : rp(x.v)] })), { kaki: ['Total', '', '', '', '', '', '', '', rp(jml(l, x => x.v))] }) : kosong('olahan', 'Belum ada barang olahan pada periode ini.', tombol('Lihat Produksi', 'menu', 'produksi', 'pas'));
HAL.olahan = () => {
  const L = lapKini(), k = kepala('Olahan', unduhan('uOlahan'), 'Terisi otomatis dari hasil produksi'); if (!L) return isi(k + muatLap, 'lebar'); const all = hitungOlahan(L);
  return isi(k + kpi([{ l: 'Nilai olahan', v: rp(jml(all, x => x.v)) }, { l: 'Jenis barang', v: all.filter(x => x.q > 0).length + ' / ' + all.length }, { l: 'Menipis', v: all.filter(x => x.q > 0 && x.b.m > 0 && x.q <= x.b.m).length, w: 'tunggu-teks' }, { l: 'Habis', v: all.filter(x => x.q <= 0).length, w: 'bahaya' }, { l: 'Segera kedaluwarsa', v: V().kdl.filter(x => brg(x.k).o).length }]) + '<div class="saring">' + cariIn('cariO', S.ui.cari) + periodeSel() + pilihIn('so', '', S.ui.so || '', [['', 'Semua status'], ['ada', 'Tersedia'], ['menipis', 'Menipis'], ['habis', 'Habis']]) + '</div><div id="daftar">' + tabelO(saringO(L)) + '</div>', 'lebar');
};
INPUT.cariO = v => { S.ui.cari = v; el('daftar').innerHTML = tabelO(saringO(lapKini())); tandaCari(v); }; INPUT.so = v => { S.ui.so = v; lepasFokus(); gambar(); };
AKSI.uOlahan = (x, t) => { const L = lapKini(); if (!L) return; const l = hitungOlahan(L); unduhRapor({ judul: 'Olahan', sub: namaP(pilihP()), bagian: [{ kolom: [['Kode', 't'], ['Barang', 't'], ['Satuan', 't'], ['Stok awal', 'n'], ['Masuk', 'n'], ['Keluar', 'n'], ['Dipakai produksi', 'n'], ['Waste', 'n'], ['Koreksi', 'n'], ['Sisa', 'n'], ['Harga pokok', 'rp'], ['Nominal', 'rp']], baris: l.map(y => [y.b.k, y.b.n, y.b.s, y.a, y.m, y.k, y.p, y.w, y.c, y.q, y.q > 0 ? y.v / y.q : 0, y.v]), kaki: ['Total', '', '', null, null, null, null, null, null, null, null, jml(l, y => y.v)] }] }, x, t); };
AKSI.bukaOlahan = (k, t, tab) => {
  tab = tab || 'mutasi'; const L = lapKini(), b = brg(k), bt = L ? L.baris.filter(r => r[2] === k && r[1] === 'PROD-MASUK').map(r => ({ id: r[8], t: r[0], q: r[3], h: r[4] / r[3] })) : [], mx = Math.max(1, ...bt.map(x => x.h));
  const batch = bt.length ? '<div class="kotak"><div class="baris"><b>Tren harga pokok per ' + e(b.s) + '</b><b style="color:var(--utama)">' + rp(bt[bt.length - 1].h) + '</b></div><div class="mini">' + bt.slice(-6).map((x, i, a) => '<div title="' + e(x.id) + ': ' + rp(x.h) + '"><i style="height:' + Math.max(6, x.h / mx * 64) + 'px"' + (i === a.length - 1 ? ' class="on"' : '') + '></i><small>' + fRp.format(x.h) + '</small></div>').join('') + '</div></div>' + bt.slice().reverse().map(x => '<div class="kotak"><div class="baris"><b>' + e(x.id) + '</b><span class="redup kecil">' + tgl(x.t) + '</span></div>' + br('Jumlah masuk', nf(x.q) + ' ' + e(b.s)) + br('Harga pokok / ' + e(b.s), rp(x.h)) + '</div>').join('') + '<p class="kecil redup">Stok dinilai dengan harga rata-rata bergerak, jadi sisa per batch tidak dihitung.</p>' : '<p class="redup">Belum ada hasil produksi pada periode ini.</p>';
  laci(b.n, garisTab('tabO', tab, [['mutasi', 'Mutasi'], ['batch', 'Batch asal']], k) + (!L ? muatLap : tab === 'mutasi' ? mutasi(L, k) : batch), tombol('Ubah', 'ubahBarang', k) + tombol('Hitung fisik', 'hitungSatu', k), 'Sisa stok: <b>' + nf(b.q) + ' ' + e(b.s) + '</b> ' + stStok(b));
  if (!L) S.laciUlang = () => AKSI.bukaOlahan(k, null, tab);
};
AKSI.tabO = (x, t) => AKSI.bukaOlahan(t.dataset.p, null, x);

/* ============================================================
 * PRODUKSI (ADMIN) DAN RESEP
 * ============================================================ */
const lTunggu = b => b.s === 'DIAJUKAN' ? lencana('Menunggu', 'tunggu') : lBatch(b);
HAL.produksi = () => {
  const s = S.ui.tabProd || 'BAHAN', g = V().bch, n = h => g.filter(b => b.s === 'DIAJUKAN' && b.h === h).length, l = g.filter(b => s === 'riwayat' ? b.s !== 'DIAJUKAN' : b.s === 'DIAJUKAN' && b.h === s);
  return isi(kepala('Produksi') + garisTab('tabProd', s, [['BAHAN', 'Bahan menunggu', n('BAHAN')], ['HASIL', 'Hasil menunggu', n('HASIL')], ['riwayat', 'Riwayat'], ['resep', 'Resep']]) + kartuGagal() + (s === 'resep' ? halResep() : l.length ? tabel(['Batch', 'Produk', 'Proses', 'Tanggal', '>Target', '>Hasil', 'Diajukan oleh', 'Status'], l.map(b => { const h = b.hs.find(x => x.k === b.k), u = ' ' + e(brg(b.k).s); return { a: 'ke', x: 'cek', p: b.id, c: ['<b>' + e(nomor(b.id)) + '</b>', '<b>' + e(brg(b.k).n) + '</b>', b.p === 'POTONG' ? 'Potong' : 'Olah', tgl(b.t), nf(b.j) + u, h ? nf(h.j) + u : '-', e(b.o), lTunggu(b)] }; })) : kosong('batch', s === 'riwayat' ? 'Belum ada batch.' : 'Tidak ada ' + (s === 'BAHAN' ? 'bahan' : 'hasil') + ' yang menunggu konfirmasi.')), 'lebar');
};
AKSI.tabProd = x => { S.ui.tabProd = x; gambar(); el('layar').scrollTop = 0; };
JUDUL.cek = id => { const b = V().bch.find(x => x.id === id); return [id + (b ? ' · ' + brg(b.k).n : ''), b ? lTunggu(b) : '']; };
HAL.cek = id => {
  const b = V().bch.find(x => x.id === id); if (!b) return isi(kosong('batch', 'Batch tidak ditemukan.')); const h = b.hs.find(x => x.k === b.k), s = h ? bul(h.j - b.j) : 0, u = ' ' + e(brg(b.k).s), kol = (a, v, w) => '<div><span class="redup">' + a + '</span><br><b class="besar"' + (w ? ' style="color:var(--bahaya)"' : '') + '>' + v + u + '</b></div>';
  return isi('<div class="kartu"><div class="baris"><h3>Ringkasan</h3><span class="redup">' + (b.p === 'POTONG' ? 'Potong' : 'Olah') + ' · ' + e(b.o) + ' · ' + tgl(b.t) + '</span></div><hr class="pisah"><div class="tiga">' + kol('Target', nf(b.j)) + (h ? kol('Hasil', nf(h.j)) + kol('Selisih', (s > 0 ? '+' : '') + nf(s), s < 0) : '') + '</div></div>' + (b.x ? info('masalah', 'awas', 'Alasan penolakan: ' + e(b.x)) : '') + rincianBatch(b) + (b.s === 'DIAJUKAN' && b.h === 'BAHAN' ? info('', 'info', 'Setelah dikonfirmasi, bahan keluar dari stok gudang. Bahan jalur Langsung masuk saat ditimbang.') : ''), 'sedang');
};
BAWAH.cek = id => { const b = V().bch.find(x => x.id === id); return b && b.s === 'DIAJUKAN' && !b.kirim ? '<div class="dua">' + tombol('Tolak', 'tolakBatch', id, 'bahaya') + tombol(b.h === 'BAHAN' ? 'Konfirmasi bahan' : 'Terima hasil', 'konfirmasi', id, 'utama') + '</div>' : ''; };
AKSI.konfirmasi = id => { const b = V().bch.find(x => x.id === id); kirim('produksi.konfirmasi', { id: id, tahap: b.h }); mundur(); roti(b.h === 'BAHAN' ? 'Bahan dikonfirmasi' : 'Hasil masuk ke stok Olahan'); };
AKSI.tolakBatch = id => { const h = V().bch.find(x => x.id === id).h; tanyaAlasan(h === 'BAHAN' ? 'Tolak bahan batch' : 'Tolak hasil batch', a => { kirim('produksi.tolak', { id: id, tahap: h, alasan: a }); mundur(); }, 'Contoh: berat hasil tidak sesuai catatan timbangan...'); };
const kodeAwal = n => { const k = String(n).toUpperCase().replace(/[^A-Z ]/g, ' ').split(/\s+/).filter(Boolean); return ((k.length > 1 ? k[0][0] + k[1][0] : (k[0] || 'XX').slice(0, 2)) + 'X').slice(0, 2); };
function formResep(k) { if (!S.ui.fr || S.ui.fr.kode !== k) { const r = V().rsp.find(x => x.k === k && x.a); S.ui.fr = { kode: k, v: r ? r.v : 0, jumlah: r ? r.j : null, berat: r ? r.w : null, batas: r ? r.t : 5, kodeBatch: r && r.kb ? r.kb : kodeAwal(brg(k).n), bahan: r ? r.b.map(x => ({ k: x.k, j: x.j })) : [] }; } return S.ui.fr; }
function halResep() {
  const l = V().rsp.filter(r => r.a), w = luas(), pl = S.ui.pilResep || (w && l[0] && l[0].k);
  return '<div class="panel2"><div class="kartu lis"><div class="baris" style="padding:16px 20px"><h3>Daftar resep</h3>' + tombol(ik('tambah') + 'Resep baru', 'resepBaru', null, 'pas') + '</div>' + (l.length ? l.map(r => '<button class="' + (r.k === pl && w ? 'pil' : '') + '" data-a="pilResep" data-x="' + e(r.k) + '"><span><b>' + e(brg(r.k).n) + '</b><small>' + nf(r.j) + ' ' + e(brg(r.k).s) + (r.w ? ' · ' + nf(r.w) + ' kg' : '') + ' · PRO-' + e(r.kb || kodeAwal(brg(r.k).n)) + '</small></span>' + lencana('v' + r.v, r.k === pl ? 'baik' : '') + '</button>').join('') : '<p class="redup" style="padding:0 20px 20px">Belum ada resep. Mulai dari produk yang paling sering dibuat.</p>') + '</div>' + (w && pl ? '<div class="kartu">' + isiResepF(pl) + '</div>' : '') + '</div>';
}
function isiResepF(k) {
  const f = formResep(k), b = brg(k), rw = V().rsp.filter(r => r.k === k).length;
  return '<div class="baris"><h2>' + e(b.n) + ' ' + lencana(f.v ? 'Versi ' + f.v + ' (aktif)' : 'Baru', 'baik') + '</h2>' + (rw ? tombol(ik('riwayat') + 'Riwayat versi', 'riwResep', k, 'pas') : '') + '</div><hr class="pisah"><div class="kisi2">' + bidang('Jumlah hasil standar', angkaIn('fr', 'jumlah', f.jumlah, b.s)) + bidang('Berat hasil standar', angkaIn('fr', 'berat', f.berat, 'kg')) + bidang('Batas selisih', angkaIn('fr', 'batas', f.batas, '%')) + bidang('Kode batch', '<div class="masuk"><span class="sat">PRO-</span><input maxlength="4" autocapitalize="characters" data-i="fr" data-x="kodeBatch" value="' + e(f.kodeBatch) + '"></div>') + '</div><div class="baris"><h3>Takaran bahan</h3>' + tombol(ik('tambah') + 'Tambah bahan', 'frTambah', null, 'pas') + '</div>' + (f.bahan.length ? tabel(['Nama bahan', '>Jumlah', 'Satuan', '>Hapus'], f.bahan.map((x, i) => ({ c: ['<b>' + e(brg(x.k).n) + '</b>', '<div class="selin">' + angkaIn('frJ', i, x.j, '', { k: 'angka', l: 'Takaran ' + brg(x.k).n }) + '</div>', e(brg(x.k).s), '<button class="ikon" data-a="frHapus" data-x="' + i + '" aria-label="Hapus">' + ik('buang') + '</button>'] }))) : '<p class="redup">Belum ada bahan.</p>') + info('', 'info', 'Perubahan resep membuat versi baru. Batch lama tetap memakai versi saat itu.') + tempatPesan + aksi(tombol(f.v ? 'Simpan versi baru' : 'Simpan resep', 'simpanResep', null, 'utama'));
}
AKSI.pilResep = k => { S.ui.pilResep = k; S.ui.fr = null; if (luas()) gambar(); else ke('resep', k); };
AKSI.resepBaru = () => pilihBarang('Resep untuk produk', b => b.o && !b.x && !V().rsp.some(r => r.k === b.k && r.a), b => AKSI.pilResep(b.k));
JUDUL.resep = () => ['Resep standar']; HAL.resep = k => isi('<div class="kartu">' + isiResepF(k) + '</div>');
INPUT.fr = (v, k) => { S.ui.fr[k] = k === 'kodeBatch' ? v.toUpperCase() : num(v); }; INPUT.frJ = (v, i) => { S.ui.fr.bahan[i].j = num(v); }; AKSI.frHapus = i => { S.ui.fr.bahan.splice(+i, 1); gambar(); };
AKSI.frTambah = () => { const f = S.ui.fr; pilihBarang('Tambah bahan', b => b.k !== f.kode && !b.x && !f.bahan.some(x => x.k === b.k), b => { f.bahan.push({ k: b.k, j: null }); gambar(); }); };
AKSI.simpanResep = (x, t) => { const f = S.ui.fr; if (!(f.jumlah > 0)) return pesanD('Isi jumlah hasil standar.'); if (!f.bahan.length || f.bahan.some(b => !(b.j > 0))) return pesanD('Isi takaran semua bahan.'); simpan('resep.simpan', { kode: f.kode, jumlah: f.jumlah, berat: f.berat || 0, batas: f.batas || 0, kodeBatch: f.kodeBatch, bahan: f.bahan }, t, () => { S.ui.fr = null; if (S.hal === 'resep') mundur(); else gambar(); roti('Resep tersimpan'); }); };
AKSI.riwResep = k => laci('Riwayat versi', V().rsp.filter(r => r.k === k).sort((a, b) => b.v - a.v).map(r => '<div class="kotak"><div class="baris"><b>Versi ' + r.v + '</b>' + (r.a ? lencana('Aktif', 'baik') : '') + '</div>' + br('Hasil standar', nf(r.j) + ' ' + e(brg(k).s)) + r.b.map(x => br(e(brg(x.k).n), nf(x.j) + ' ' + e(brg(x.k).s))).join('') + '</div>').join(''), '', e(brg(k).n));

/* ============================================================
 * WASTE, PERSETUJUAN, OPNAME
 * ============================================================ */
const wasteUmum = HAL.waste, bisaW = w => w.s === 'MENUNGGU' && !w.saya && !w.kirim && (saya().peran === 'pemilik' || w.v <= V().set.batasWaste);
const aksiW = id => tombol('Tolak', 'tolakWaste', id, 'bahaya') + tombol('Setujui', 'setujuWaste', id, 'utama');
HAL.waste = () => {
  if (!kelola()) return wasteUmum(); const s = S.ui.tabW || 'tunggu', f = S.ui.fw || (S.ui.fw = { p: '', d: '' }), all = V().wst, w = luas(), l = all.filter(x => (s === 'tunggu') === (x.s === 'MENUNGGU') && (!f.p || x.p === f.p) && (!f.d || x.d === f.d)), pl = w && (l.find(x => x.id === S.ui.pilW) || l[0]);
  const tb = () => tabel(['Waktu', 'Lokasi', 'Barang', '>Jumlah', 'Penyebab', '>Nilai', 'Status'], l.map(x => ({ a: w ? 'pilW' : 'bukaW', x: x.id, pilih: pl && pl.id === x.id, c: [tgl(x.t), e(x.d), '<b>' + e(brg(x.k).n) + '</b>', nf(x.j) + ' ' + e(brg(x.k).s), e(x.p), rp(x.v), lSt(x.s)] })));
  return isi(kepala('Waste', tombol(ik('tambah') + 'Catat waste', 'ke', 'wastebaru', 'utama pas'), 'Periksa dan catat barang rusak, terbuang, atau gagal produksi') + kartuGagal() + '<div class="saring">' + segmen('tabW', s, [['tunggu', 'Menunggu (' + all.filter(x => x.s === 'MENUNGGU').length + ')'], ['z', 'Riwayat']]) + pilihIn('fw', 'p', f.p, [['', 'Semua penyebab'], ['Gagal produksi', 'Gagal produksi'], ['Rusak di gudang', 'Rusak di gudang'], ['Terbuang di divisi', 'Terbuang di divisi']]) + pilihIn('fw', 'd', f.d, [['', 'Semua lokasi']].concat([...new Set(all.map(x => x.d))].map(x => [x, x]))) + '</div>' + (!l.length ? kosong('buang', s === 'tunggu' ? 'Tidak ada waste yang menunggu persetujuan.' : 'Belum ada waste yang dicatat.') : w ? '<div class="panel2 kanan2"><div>' + tb() + '</div><div class="kartu">' + rincianW(pl) + (bisaW(pl) ? '<div class="dua">' + aksiW(pl.id) + '</div>' : '') + '</div></div>' : tb()), 'lebar');
};
AKSI.tabW = x => { S.ui.tabW = x; S.ui.pilW = null; gambar(); }; INPUT.fw = (v, k) => { S.ui.fw[k] = v; lepasFokus(); gambar(); }; AKSI.pilW = x => { S.ui.pilW = x; gambar(); };
function rincianW(w) {
  const b = brg(w.k), bw = V().set.batasWaste;
  return '<div class="baris"><div><span class="kecil redup">' + e(nomor(w.id)) + '</span><h2>' + e(b.n) + '</h2></div>' + lSt(w.s) + '</div>' + (saya().peran === 'admin' && w.s === 'MENUNGGU' && !w.saya && w.v > bw ? info('tunggu', 'awas', 'Perlu persetujuan pemilik. ' + (bw ? 'Nilai ' + rp(w.v) + ' melebihi batas admin ' + rp(bw) + '.' : 'Batas persetujuan admin belum diatur.')) : w.s === 'MENUNGGU' && w.saya ? info('', 'info', 'Waste yang Anda catat sendiri disetujui orang lain.') : '') + (w.f ? kotakFoto(w.f, '') : '') + '<div class="dua">' + dl('Jumlah', nf(w.j) + ' ' + e(b.s)) + dl(w.s === 'MENUNGGU' ? 'Estimasi nilai' : 'Nilai', rp(w.v)) + dl('Lokasi', e(w.d)) + dl('Dicatat oleh', e(w.o)) + dl('Penyebab', e(w.p)) + dl('Waktu', tgl(w.t) + (w.w ? ', ' + w.w.slice(11) : '')) + (w.b ? dl('Batch', e(w.b)) : '') + '</div>' + info('', 'daftar', e(w.a)) + (w.x ? info('masalah', 'awas', 'Alasan penolakan: ' + e(w.x)) : '');
}
AKSI.bukaW = id => { const w = V().wst.find(x => x.id === id); laci('Rincian waste', rincianW(w), bisaW(w) ? aksiW(id) : ''); muatFoto(); };
AKSI.setujuWaste = id => { tutupDialog(); kirim('waste.setujui', { id: id }); gambar(); roti('Waste disetujui'); };

const opnTunggu = () => { const o = {}; V().opn.filter(x => x.s === 'MENUNGGU').forEach(x => { (o[x.id] = o[x.id] || []).push(x); }); return o; };
const wasteP = () => V().wst.filter(w => w.s === 'MENUNGGU' && !w.saya), sel2 = (s, b, k) => lencana((s > 0 ? '+' : '') + nf(s) + ' ' + b.s, k || (s < 0 ? 'masalah' : 'tunggu'));
HAL.persetujuan = () => {
  const t = S.ui.tabP || 'opname', o = opnTunggu(), ids = Object.keys(o), w = wasteP();
  const kO = id => { const l = o[id], ub = l.filter(x => Math.abs(brg(x.k).q - x.b) > 1e-6); return '<div class="kartu"><div class="baris"><div><h3>' + e(id) + '</h3><span class="redup">' + tgl(l[0].t) + ' · dihitung ' + e(l[0].o) + '</span></div>' + lSt('MENUNGGU') + '</div>' + (ub.length ? info('tunggu', 'awas', 'Stok ' + ub.map(x => e(brg(x.k).n)).join(', ') + ' berubah sejak dihitung. Sebaiknya minta hitung ulang.') : '') + tabel(['Barang', '>Stok buku', '>Stok fisik', '>Selisih', '>Nilai', 'Alasan'], l.map(x => { const b = brg(x.k), s = bul(x.f - x.b); return { c: ['<b>' + e(b.n) + '</b><small>' + e(x.k) + '</small>', nf(x.b) + ' ' + e(b.s), nf(x.f) + ' ' + e(b.s), sel2(s, b), rp(s * b.h), e(x.a)] }; })) + aksi(tombol('Tolak, hitung ulang', 'opnTolak', id, 'bahaya'), tombol('Setujui koreksi', 'opnSetuju', id, 'utama')) + '</div>'; };
  const kW = x => '<div class="kartu wper">' + (x.f ? kotakFoto(x.f, 'fotoK') : '') + '<div class="kol"><div class="baris"><h3>' + e(brg(x.k).n) + ' (' + e(x.k) + ')</h3>' + lSt(x.s) + '</div><div class="kisi3"><span>Jumlah: <b>' + nf(x.j) + ' ' + e(brg(x.k).s) + '</b></span><span>Penyebab: <b>' + e(x.p) + '</b></span><span>Nilai kerugian: <b class="merahT">' + rp(x.v) + '</b></span></div><span class="kecil redup">Dicatat oleh: ' + e(x.o) + ' · ' + tgl(x.t) + '</span>' + info('', 'daftar', e(x.a)) + (bisaW(x) ? aksi(aksiW(x.id)) : '<span class="kecil redup">Menunggu persetujuan pemilik</span>') + '</div></div>';
  return isi(kepala('Persetujuan', '', 'Tinjau koreksi opname dan laporan waste yang diajukan staf') + garisTab('tabP', t, [['opname', 'Koreksi opname', ids.length], ['waste', 'Waste', w.length]]) + (t === 'opname' ? (ids.length ? ids.map(kO).join('') : kosong('beres', 'Tidak ada koreksi opname yang menunggu persetujuan saat ini.', tombol('Lihat riwayat opname', 'menu', 'opname', 'pas'))) : w.length ? w.map(kW).join('') : kosong('beres', 'Tidak ada waste yang menunggu persetujuan saat ini.')), 'lebar');
};
AKSI.tabP = x => { S.ui.tabP = x; gambar(); };
AKSI.opnTolak = id => { const k = opnTunggu()[id].map(x => x.k); tanyaAlasan('Tolak koreksi', a => { kirim('opname.putus', { id: id, k: k, tolak: 1, alasan: a }); gambar(); }, 'Contoh: hitung ulang rak BM 1...'); };
AKSI.opnSetuju = (id, t) => { const k = opnTunggu()[id].map(x => x.k); simpan('opname.putus', { id: id, k: k }, t, 'Koreksi opname tercatat', { STOK_BERUBAH: r => tanya('Stok berubah sejak dihitung', e(r.pesan), 'Setujui selisih apa adanya', b => simpan('opname.putus', { id: id, k: k, paksa: 1 }, b, 'Koreksi opname tercatat')) }); };

/** Barang yang masih menunggu persetujuan opname tidak dihitung ulang dulu. */
const bisaHitung = b => !b.x && !V().opn.some(x => x.k === b.k && x.s === 'MENUNGGU');
const drafOpn = () => S.draf.opname || (S.draf.opname = { i: {} }), hitOpn = () => Object.keys(drafOpn().i).filter(k => drafOpn().i[k].f !== null), bedaOpn = () => hitOpn().filter(k => Math.abs(drafOpn().i[k].f - brg(k).q) > 1e-6), siapOpn = () => hitOpn().length > 0 && bedaOpn().every(k => drafOpn().i[k].a.trim().length > 2);
HAL.opname = () => {
  const d = drafOpn(), hit = hitOpn(), beda = bedaOpn(), tunda = {}; V().opn.forEach(x => { if (x.s === 'MENUNGGU') tunda[x.k] = 1; });
  const jadwal = f => { const l = V().brg.filter(x => x.f === f && !x.l && !x.x), j = l.filter(x => jatuhHitung(x) && !tunda[x.k]); return '<button class="kartu" data-a="mulaiHitung" data-x="' + f + '"><div class="baris" style="width:100%"><span class="bulat kcl">' + ik('tanggal') + '</span>' + (j.length ? lencana('Perlu dihitung', 'baik') : lencana('Sudah dihitung')) + '</div><h3>' + f + '</h3><span class="redup">' + j.length + ' dari ' + l.length + ' barang belum dihitung</span></button>'; };
  const tinjau = hit.length ? '<div class="kartu rapatb"><div><h2>Tinjau hasil opname</h2><span class="redup">' + hit.length + ' barang dihitung, ' + beda.length + ' berbeda.' + (beda.length ? ' Isi alasan sebelum dikirim ke pemilik.' : '') + '</span></div>' + (beda.length ? tabel(['Barang', '>Stok buku', '>Stok fisik', '>Selisih', 'Alasan'], beda.map(k => { const x = brg(k); return { c: ['<b>' + e(x.n) + '</b><small>' + e(k) + '</small>', nf(x.q) + ' ' + e(x.s), nf(d.i[k].f) + ' ' + e(x.s), sel2(bul(d.i[k].f - x.q), x, 'masalah'), teksIn('oAlasan', k, d.i[k].a, 'Contoh: kemasan rusak')] }; })) : info('baik', 'beres', 'Semua hitungan sesuai dengan stok buku.')) + '<div class="aksi">' + tombol('Hapus hitungan', 'opnHapus') + tombol(ik('kirim') + (beda.length ? 'Kirim ke pemilik' : 'Simpan hasil'), 'opnKirim', null, 'utama', !siapOpn()) + '</div></div>' : '';
  return isi(kepala('Opname', '', 'Kelola jadwal hitung fisik dan tinjau selisih stok gudang') + kartuGagal() + '<b class="redup">Jadwal hitung</b><div class="kisi3">' + ['Harian', 'Mingguan', 'Bulanan'].map(jadwal).join('') + '</div><div>' + tombol(ik('saring') + 'Pilih kategori atau rak lain', 'hitungLain', null, 'pas') + '</div>' + tinjau + (V().opn.length ? '<h3>Riwayat</h3>' + tabel(['Tanggal', 'Nomor', 'Barang', '>Buku', '>Fisik', 'Alasan', 'Status'], V().opn.slice(0, 60).map(x => ({ c: [tgl(x.t), e(x.id), '<b>' + e(brg(x.k).n) + '</b>', nf(x.b), nf(x.f), e(x.a || '-') + (x.x ? '<small class="merahT">Ditolak: ' + e(x.x) + '</small>' : ''), lSt(x.s)] }))) : ''), 'lebar');
};
AKSI.mulaiHitung = f => { const l = V().brg.filter(b => b.f === f && !b.l && bisaHitung(b)), j = l.filter(jatuhHitung); S.ui.hitung = { j: f, k: (j.length ? j : l).map(b => b.k) }; ke('hitung'); };
AKSI.hitungLain = () => { const kt = [...new Set(V().brg.map(b => b.c))], rk = [...new Set(V().brg.map(b => b.r).filter(Boolean))].sort(), t = (k, x) => '<button class="tombol pas" data-a="hitungK" data-x="' + e(x) + '">' + e(k) + '</button>'; dialog('Pilih yang dihitung', '<b class="redup">Kategori</b><div class="cipw">' + kt.map(k => t(katNama(k), 'c' + k)).join('') + '</div><b class="redup">Rak</b><div class="cipw">' + rk.map(k => t(k, 'r' + k)).join('') + '</div>'); };
AKSI.hitungK = x => { tutupDialog(); const n = x.slice(1); S.ui.hitung = { j: x[0] === 'c' ? katNama(n) : 'Rak ' + n, k: V().brg.filter(b => !b.l && bisaHitung(b) && (x[0] === 'c' ? b.c === n : b.r === n)).map(b => b.k) }; ke('hitung'); };
INPUT.oAlasan = (v, k) => { drafOpn().i[k].a = v; simpanDraf(); el('layar').querySelector('[data-a=opnKirim]').disabled = !siapOpn(); };
AKSI.opnHapus = () => tanya('Hapus hitungan?', 'Semua jumlah fisik yang belum dikirim akan dihapus dari perangkat ini.', 'Hapus hitungan', () => { delete S.draf.opname; simpanDraf(); gambar(); }, 'Batal', 1);
AKSI.opnKirim = () => { const d = drafOpn(); kirim('opname.kirim', { item: hitOpn().map(k => ({ k: k, f: d.i[k].f, a: d.i[k].a })) }); delete S.draf.opname; simpanDraf(); gambar(); roti('Hasil opname dikirim'); };
JUDUL.hitung = () => ['Hitung Stok'];
const barHitung = () => { const h = S.ui.hitung, d = drafOpn(), n = h.k.filter(k => d.i[k] && d.i[k].f !== null).length; return '<div class="baris"><b>' + e(h.j) + ' · ' + n + ' dari ' + h.k.length + ' barang dihitung</b>' + lencana(Math.round(n / h.k.length * 100) + '%', 'lembut') + '</div>' + bar(n / h.k.length * 100); };
HAL.hitung = () => {
  const h = S.ui.hitung, d = drafOpn(); if (!h || !h.k.length) return isi(kosong('opname', 'Tidak ada barang untuk dihitung.', tombol('Kembali', 'mundur', null, 'pas')));
  return isi('<div class="kartu" id="oBar">' + barHitung() + '</div><div class="daftar">' + h.k.map(k => { const b = brg(k), x = d.i[k], ok = x && x.f !== null; return '<div class="kartu brg2"><div class="baris"><div class="cipb">' + lencana(k, 'lembut') + (b.r ? lencana('Rak ' + b.r, 'lembut') : '') + '</div><span data-ok="' + e(k) + '">' + (ok ? lencana('Terhitung', 'baik') : '') + '</span></div><h3>' + e(b.n) + '</h3><span class="kecil redup">Jumlah fisik saat ini</span><div class="hitung"><button data-a="oLangkah" data-x="' + e(k) + '" data-n="-1" aria-label="Kurangi">' + ik('kurang') + '</button>' + angkaIn('oJml', k, ok ? x.f : null, b.s, { k: 'jumbo', p: '-', l: 'Jumlah fisik ' + b.n }) + '<button data-a="oLangkah" data-x="' + e(k) + '" data-n="1" aria-label="Tambah">' + ik('tambah') + '</button></div></div>'; }).join('') + '</div>', 'lebar');
};
const setelO = (k, n) => { const d = drafOpn(); if (n === null) delete d.i[k]; else d.i[k] = { f: n, a: (d.i[k] || {}).a || '' }; simpanDraf(); el('oBar').innerHTML = barHitung(); el('layar').querySelector('[data-ok="' + CSS.escape(k) + '"]').innerHTML = n === null ? '' : lencana('Terhitung', 'baik'); };
INPUT.oJml = (v, k) => setelO(k, num(v)); AKSI.oLangkah = (k, t) => { const n = Math.max(0, bul(((drafOpn().i[k] || {}).f || 0) + +t.dataset.n)); el('layar').querySelector('input[data-x="' + CSS.escape(k) + '"]').value = isian(n); setelO(k, n); };
BAWAH.hitung = () => S.ui.hitung ? tombol(ik('beres') + 'Simpan hitungan', 'menu', 'opname', 'utama') : '';

/* ============================================================
 * TAGIHAN: NOTA, PENGAJUAN, VENDOR, PENCOCOKAN
 * ============================================================ */
const sisaN = n => n.tot - n.d, ajuBuka = p => /^(DIAJUKAN|DIBAYAR SEBAGIAN)$/.test(p.s), minggu = t => t && t <= hari(7);
const belumAju = () => V().nota.filter(n => n.b !== 'LUNAS' && !n.aj && n.s !== 'DIBELI' && !n.kirim);
const lunasPeriode = l => l.filter(p => p.s === 'LUNAS' && p.b.length && periodeDari(p.b[p.b.length - 1].t) === periodeDari(hari()));
HAL.tagihan = () => {
  const pr = saya().peran, aj = V().aju, N = V().nota, rekT = V().vnd.filter(v => v.sr === 'MENUNGGU').length;
  const tabs = pr === 'admin' ? [['nota', 'Nota', belumAju().length], ['aju', 'Pengajuan', aj.filter(ajuBuka).length], ['vendor', 'Vendor'], ['cocok', 'Pencocokan', N.filter(n => n.s === 'SELISIH' || n.l).length]]
    : pr === 'pemilik' ? [['bayar', 'Perlu dibayar', aj.filter(p => p.p === 'OWNER' && ajuBuka(p)).length], ['aju', 'Semua pengajuan'], ['vendor', 'Vendor', rekT], ['cocok', 'Pencocokan'], ['uang', 'Uang belanja', V().uang.filter(x => x.s === 'DILAPORKAN').length]]
    : [['bayar', 'Perlu dibayar', aj.filter(ajuBuka).length], ['tempo', 'Tempo', N.filter(n => n.c === 'Tempo' && n.b !== 'LUNAS').length], ['selisih', 'Selisih', N.filter(n => n.s === 'SELISIH').length], ['periksa', 'Belum diperiksa', N.filter(n => n.s === 'DITIMBANG').length], ['lunas', 'Lunas'], ['vendor', 'Vendor', rekT]];
  const t = tabs.some(x => x[0] === S.ui.tabT) ? S.ui.tabT : tabs[0][0]; S.ui.tabTk = t;
  const isiT = { nota: tNota, aju: tAju, vendor: tVendor, cocok: tCocok, bayar: tBayar, uang: () => isiUang(1), tempo: () => tabelNota(N.filter(n => n.c === 'Tempo' && n.b !== 'LUNAS').sort((a, b) => a.jt < b.jt ? -1 : 1), 'Tidak ada pembayaran tempo.'), selisih: () => tabelNota(N.filter(n => n.s === 'SELISIH'), 'Tidak ada nota yang selisih.'), periksa: () => tabelNota(N.filter(n => n.s === 'DITIMBANG'), 'Semua nota sudah diperiksa.'), lunas: () => tabelNota(N.filter(n => n.b === 'LUNAS'), 'Belum ada nota lunas.') };
  return isi(kepala('Tagihan', t === 'vendor' && pr !== 'finance' ? tombol(ik('tambah') + 'Tambah vendor', 'formVendor', '', 'utama pas') : '', { admin: 'Kelola nota pembelian, pengajuan pembayaran, dan pencocokan', pemilik: 'Pengajuan pembayaran yang dikirim langsung dari gudang', finance: 'Pengajuan pembayaran yang ditangani Finance' }[pr]) + garisTab('tabT', t, tabs) + kartuGagal() + isiT[t](), 'lebar');
};
AKSI.tabT = x => { S.ui.tabT = x; S.ui.cari = ''; gambar(); el('layar').scrollTop = 0; };
const pilN = () => S.ui.pn || (S.ui.pn = {}), pnPilihan = () => belumAju().filter(n => pilN()[n.id] && n.v);
function tNota() {
  const l = belumAju(), g = {}, p = pilN(), aj = V().aju.filter(ajuBuka), sg = l.filter(n => minggu(n.jt)); l.forEach(n => { const k = n.v || n.n.toLowerCase(); (g[k] = g[k] || { n: n.n, v: n.v, l: [] }).l.push(n); });
  const baris = (x, n) => '<button data-a="' + (x.v ? 'pnPilih' : 'bukaNota') + '" data-x="' + e(n.id) + '"><i class="cek' + (p[n.id] ? ' on' : '') + '">' + (p[n.id] ? ik('cek') : '') + '</i><span><b>' + e(n.no) + '</b> ' + (n.s === 'SELISIH' ? lSt('SELISIH') : n.jt && n.jt <= hari() ? lencana(n.jt < hari() ? 'Lewat jatuh tempo' : 'Jatuh tempo hari ini', 'masalah') : '') + '<small>' + e(n.i.map(i => brg(i.k).n).join(', ')) + '</small></span><span class="kanan"><small>' + (n.jt ? 'Tempo ' + tgl(n.jt) : e(n.c)) + '</small><b>' + rp(sisaN(n)) + '</b></span></button>';
  return kpi([{ l: 'Nota belum diajukan', v: rp(jml(l, sisaN)), s: l.length + ' nota dari ' + Object.keys(g).length + ' vendor' }, { l: 'Jatuh tempo 7 hari', v: rp(jml(sg, sisaN)), s: sg.length + ' nota perlu segera diajukan', w: sg.length ? 'bahaya' : '' }, { l: 'Menunggu pembayaran', v: rp(jml(aj, sisaN)), s: aj.length + ' pengajuan aktif' }]) +
    (l.length ? Object.values(g).map(x => '<div class="kartu lis"><div class="baris" style="padding:16px 20px"><div class="cipb"><span class="bulat kcl">' + ik('toko') + '</span><div><h3>' + e(x.n) + '</h3><span class="kecil redup">' + x.l.length + ' nota · ' + rp(jml(x.l, sisaN)) + '</span></div></div>' + (x.v ? '<button class="tautan" data-a="pnSemua" data-x="' + e(x.v) + '">' + (x.l.every(n => p[n.id]) ? 'Batalkan semua' : 'Pilih semua') + '</button>' : '<button class="tombol pas" data-a="formVendor" data-x="" data-p="' + e(x.n) + '">Lengkapi vendor</button>') + '</div>' + x.l.map(n => baris(x, n)).join('') + '</div>').join('') : kosong('beres', 'Semua nota sudah diajukan atau lunas.'));
}
AKSI.pnPilih = id => { const p = pilN(); if (p[id]) delete p[id]; else p[id] = 1; gambar(); };
AKSI.pnSemua = v => { const p = pilN(), l = belumAju().filter(n => n.v === v), s = l.every(n => p[n.id]); l.forEach(n => { if (s) delete p[n.id]; else p[n.id] = 1; }); gambar(); };
BAWAH.tagihan = () => { if (saya().peran !== 'admin' || S.ui.tabTk !== 'nota') return ''; const l = pnPilihan(); return l.length ? '<div class="ringkas"><b>' + l.length + ' nota dipilih, ' + rp(jml(l, sisaN)) + '</b></div>' + tombol('Buat pengajuan', 'ke', 'ajukan', 'utama') : ''; };
function payer(v, tot) { const lain = jml(V().aju.filter(a => a.v === v && a.t === hari() && a.s !== 'DIKEMBALIKAN'), a => a.tot), b = V().set.batasOwner; if (V().set.manual) return ['Owner', 'PDF dikirim manual oleh admin']; return vendor(v).pt === 'Owner' ? ['Owner', 'Vendor selalu dibayar owner'] : b === null || b === undefined ? ['Owner', 'Batas nominal belum diatur'] : tot + lain >= b ? ['Owner', 'Di atas batas nominal'] : ['Finance', 'Di bawah batas nominal']; }
JUDUL.ajukan = () => ['Buat Pengajuan', lencana('Draf', 'lembut')];
HAL.ajukan = () => {
  const g = {}; pnPilihan().forEach(n => { (g[n.v] = g[n.v] || []).push(n); }); const k = Object.keys(g); if (!k.length) return isi(kosong('nota', 'Belum ada nota yang dipilih.', tombol('Pilih nota', 'mundur', null, 'pas')));
  return isi(k.map(v => { const x = vendor(v), tot = jml(g[v], sisaN), p = payer(v, tot), t = g[v].map(n => n.jt).filter(Boolean).sort()[0]; return '<div class="kartu"><div class="baris"><h2>' + e(x.n) + '</h2><div class="kanan">' + lencana('Dibayar ' + p[0].toLowerCase(), p[0] === 'Owner' ? 'tunggu' : 'lembut') + '<div class="kecil redup">' + p[1] + '</div></div></div><div class="dua">' + dl('Rekening tujuan', (x.rk ? e(x.bk + ' ' + x.rk) + '<br>a.n. ' + e(x.pr) : 'Belum diisi') + (x.sr ? '<br>' + lSt(x.sr) : '')) + dl('Jatuh tempo', t ? tgl(t) : 'Mengikuti tempo vendor') + '</div>' + tabel(['Nomor nota', 'Tanggal', 'Barang', '>Nominal'], g[v].map(n => ({ c: ['<b>' + e(n.no) + '</b>', tgl(n.tn), e(n.i.map(i => brg(i.k).n).join(', ')), rp(sisaN(n))] })), { kaki: ['', '', 'Total pengajuan', rp(tot)] }) + '</div>'; }).join('') + tempatPesan, 'sedang');
};
BAWAH.ajukan = () => pnPilihan().length ? '<div class="dua">' + tombol('Batal', 'mundur') + tombol(V().set.manual ? 'Buat pengajuan' : ik('kirim') + 'Kirim pengajuan', 'kirimAju', null, 'utama') + '</div>' : '';
AKSI.kirimAju = (x, t) => simpan('pengajuan.buat', { nota: pnPilihan().map(n => n.id) }, t, r => { S.ui.pn = {}; S.ui.tabT = 'aju'; ke('tagihan', null, 1); const id = r.ref.split(', '); if (V().set.manual) { roti(id.length > 1 ? id.length + ' pengajuan dibuat' : 'Pengajuan ' + id[0] + ' dibuat'); AKSI.bukaAju(id[0]); } else roti('Pengajuan ' + r.ref + ' dikirim'); });

const namaPayer = p => p.p === 'OWNER' ? 'Owner' : 'Finance';
const tabelAju = (l, k) => l.length ? tabel(['Nomor', 'Vendor', 'Tanggal', 'Jatuh tempo', '>Total', 'Pembayar', 'Status'], l.map(p => ({ a: 'bukaAju', x: p.id, c: ['<b>' + e(p.id) + '</b>', e(vendor(p.v).n), tgl(p.t) + (ajuBuka(p) && V().set.manual ? '<small>' + (/^Dikirim ke owner/.test(p.c) ? 'Sudah dikirim ke owner' : p.s === 'DIAJUKAN' ? 'Belum dikirim ke owner' : '') + '</small>' : ''), ajuBuka(p) && p.jt < hari() ? '<span class="merahT">' + tgl(p.jt) + '</span>' : tgl(p.jt), '<b>' + rp(p.tot) + '</b>', namaPayer(p), lSt(p.s)] }))) : kosong('beres', k);
function tAju() {
  const l = V().aju, f = S.ui.fa || '', q = (S.ui.cari || '').toLowerCase(), buka = l.filter(ajuBuka), sb = l.filter(p => p.s === 'DIBAYAR SEBAGIAN'), ln = lunasPeriode(l), kb = l.filter(p => p.s === 'DIKEMBALIKAN');
  return kpi([{ l: 'Sedang diajukan', v: rp(jml(buka, sisaN)), s: buka.length + ' pengajuan aktif' }, { l: 'Dibayar sebagian', v: rp(jml(sb, p => p.d)), s: sb.length + ' pengajuan' }, { l: 'Lunas periode ini', v: rp(jml(ln, p => p.tot)), s: ln.length + ' pengajuan', w: 'utama' }, { l: 'Dikembalikan', v: kb.length, s: 'Perlu diajukan ulang', w: kb.length ? 'bahaya' : '' }]) + '<div class="saring">' + cariDi('cariAnt', 'Cari nomor atau vendor...') + pilihIn('fa', '', f, [['', 'Semua status']].concat(['DIAJUKAN', 'DIBAYAR SEBAGIAN', 'LUNAS', 'DIKEMBALIKAN'].map(s => [s, STATUS[s][0]]))) + tombol(ik('unduh') + 'Ekspor Excel', 'uAju', null, 'pas') + '</div>' + tabelAju(l.filter(p => (!f || p.s === f) && (!q || (p.id + ' ' + vendor(p.v).n).toLowerCase().indexOf(q) >= 0)), 'Belum ada pengajuan.');
}
INPUT.fa = v => { S.ui.fa = v; lepasFokus(); gambar(); };
AKSI.uAju = () => { const l = V().aju; if (!l.length) return roti('Belum ada pengajuan.', 1); excel('Daftar pengajuan ' + hari(), [['Pengajuan', [['Nomor', 'Tanggal', 'Vendor', 'Rekening', 'Pembayar', 'Alasan', 'Total', 'Dibayar', 'Jatuh tempo', 'Status']].concat(l.map(p => { const v = vendor(p.v); return [p.id, tgl(p.t), v.n, v.bk + ' ' + v.rk, namaPayer(p), p.ap, p.tot, p.d, tgl(p.jt), STATUS[p.s][0]]; }))]]); };
function tBayar() { const l = V().aju.filter(p => p.p === (saya().peran === 'pemilik' ? 'OWNER' : 'FINANCE')), b = l.filter(ajuBuka), sg = b.filter(p => minggu(p.jt)); return kpi([{ l: 'Perlu dibayar', v: rp(jml(b, sisaN)), s: b.length + ' pengajuan' }, { l: 'Jatuh tempo 7 hari', v: rp(jml(sg, sisaN)), w: sg.length ? 'bahaya' : '' }, { l: 'Lunas periode ini', v: rp(jml(lunasPeriode(l), p => p.tot)) }]) + tabelAju(b, 'Tidak ada pengajuan yang perlu dibayar.'); }
const gabungByr = l => { const o = {}; l.forEach(b => { const k = [b.t, b.c, b.r, b.o, b.f].join('|'); if (o[k]) o[k].j += b.j; else o[k] = Object.assign({}, b); }); return Object.values(o); };
AKSI.bukaAju = id => {
  const p = V().aju.find(x => x.id === id), v = vendor(p.v), pr = saya().peran, manual = !!V().set.manual, adm = pr === 'admin' && manual, terkirim = /^Dikirim ke owner/.test(p.c), boleh = ajuBuka(p) && !p.kirim && (adm || (pr === 'finance' && p.p === 'FINANCE') || (pr === 'pemilik' && p.p === 'OWNER')), nt = p.n.map(i => V().nota.find(n => n.id === i)).filter(Boolean);
  laci(p.id, '<div class="cipb">' + lSt(p.s) + lencana(namaPayer(p), 'lembut') + '<span class="kecil redup">' + e(p.ap) + '</span></div><div class="kotak"><div class="baris"><span class="redup">Rekening tujuan</span>' + (v.sr ? lSt(v.sr) : lencana('Belum diisi', 'masalah')) + '</div>' + (v.rk ? '<b>' + e(v.bk + ' ' + v.rk) + '</b><span>a.n. ' + e(v.pr) + '</span>' : '') + (v.sr === 'MENUNGGU' && pr !== 'admin' ? tombol('Verifikasi rekening', 'verifVendor', v.id) : '') + '</div>' + br('Jatuh tempo', tgl(p.jt)) + (p.s === 'DIKEMBALIKAN' && p.c ? info('masalah', 'awas', 'Dikembalikan: ' + e(p.c)) : '') + (nt.length ? '<h3>Daftar nota (' + nt.length + ')</h3><div class="kotak">' + nt.map(n => '<button class="lbr" data-a="bukaNota" data-x="' + e(n.id) + '"><span><b>' + e(n.no) + '</b> ' + (n.s === 'SELISIH' ? lSt(n.s) : '') + '<small>' + tgl(n.tn) + ' · ' + e(n.i.map(i => brg(i.k).n).join(', ')) + '</small></span><b>' + rp(n.tot) + '</b>' + ik('lanjut') + '</button>').join('') + '</div>' : '') + br('Total tagihan', '<span class="besar">' + rp(p.tot) + '</span>') +
    '<h3>Riwayat pembayaran</h3><div class="kotak">' + (p.b.length ? gabungByr(p.b).map(b => '<div class="baris"><div><b>' + tgl(b.t) + ' · ' + e(b.c) + '</b><div class="kecil redup">' + e(b.r || '-') + ' · ' + e(b.o) + (b.f ? ' · <button class="tautan" data-a="lihatFoto" data-x="' + e(b.f) + '">Bukti</button>' : '') + '</div></div><b>' + rp(b.j) + '</b></div>').join('') : '<span class="redup">Belum ada pembayaran tercatat.</span>') + '</div>' + (adm && ajuBuka(p) ? info(terkirim ? 'baik' : '', terkirim ? 'beres' : 'info', terkirim ? e(p.c) + '. Setelah owner membayar, catat pembayarannya di sini.' : '<b>Langkah pengajuan</b>1. Unduh PDF, foto nota sudah ikut di dalamnya.<br>2. Kirim ke owner lewat WhatsApp atau email.<br>3. Setelah dibayar, catat pembayaran dan unggah buktinya.') : '') + tombol(ik('berkas') + 'Unduh PDF pengajuan', 'pdfAju', id, adm && !terkirim ? 'utama' : '') + (adm && p.s === 'DIAJUKAN' && !terkirim ? tombol(ik('cek') + 'Tandai sudah dikirim ke owner', 'tandaiKirim', id) : ''),
    boleh ? (p.s === 'DIAJUKAN' ? tombol(adm ? 'Batalkan' : 'Kembalikan', 'kembaliAju', id) : '') + (pr === 'pemilik' && !manual ? tombol('Alihkan ke finance', 'alihAju', id) : '') + tombol('Catat pembayaran', 'formBayar', id, 'utama') : '', e(v.n) + ' · ' + tgl(p.t));
};
AKSI.tandaiKirim = id => { kirim('pengajuan.kirim', { id: id }); tutupDialog(); gambar(); roti('Ditandai sudah dikirim ke owner'); };
AKSI.pdfAju = (id, t) => buatPdf(t, () => api('pengajuan.pdf', { id: id }));
AKSI.verifVendor = id => { const v = vendor(id); tanya('Verifikasi rekening?', 'Pastikan sudah dicocokkan langsung dengan vendor:<br><b>' + e(v.n) + '</b><br><b>' + e(v.bk + ' ' + v.rk) + '</b><br>a.n. ' + e(v.pr), 'Rekening benar', b => simpan('vendor.verifikasi', { id: id, rekening: v.rk }, b, 'Rekening terverifikasi')); };
AKSI.kembaliAju = id => tanyaAlasan(saya().peran === 'admin' ? 'Batalkan pengajuan' : 'Kembalikan pengajuan', a => { kirim('pengajuan.kembalikan', { id: id, alasan: a }); gambar(); roti(saya().peran === 'admin' ? 'Pengajuan dibatalkan, nota dapat diajukan lagi' : 'Pengajuan dikembalikan ke gudang'); }, 'Tulis alasan tagihan dikembalikan ke gudang...');
AKSI.alihAju = id => tanya('Alihkan ke finance?', e(id) + ' akan dibayar oleh finance dan hilang dari daftar Anda.', 'Alihkan', b => simpan('pengajuan.alihkan', { id: id }, b, 'Pengajuan dialihkan ke finance'));
AKSI.formBayar = id => { const p = V().aju.find(x => x.id === id); S.ui.fby = { id: id, jumlah: bul(sisaN(p)), cara: 'Transfer', tanggal: hari(), referensi: '', foto: '' }; gambarBayar(); };
function gambarBayar() {
  const f = S.ui.fby, p = V().aju.find(x => x.id === f.id), v = vendor(p.v), tf = f.cara === 'Transfer', tahan = tf && v.sr !== 'TERVERIFIKASI' && !V().set.manual;
  laci('Catat pembayaran', '<div class="kotak"><b>' + e(v.n) + '</b>' + (v.rk ? '<span>' + e(v.bk + ' ' + v.rk) + ' a.n. ' + e(v.pr) + '</span>' : '') + br('Sisa tagihan', rp(sisaN(p))) + '</div>' + bidang('Jumlah', uangIn('fbyR', '', f.jumlah, 'jumbo')) + '<div class="bidang"><span>Cara bayar</span>' + segmen('fbyC', f.cara, [['Transfer', 'Transfer'], ['Tunai', 'Tunai']]) + '</div>' + (tahan ? info('tunggu', 'awas', v.rk ? 'Rekening vendor belum diverifikasi, jadi belum dapat dibayar lewat transfer.' : 'Rekening vendor belum diisi oleh gudang.') : '') + '<div class="bidang"><span>Tanggal</span>' + tglSel('fbyT', '', f.tanggal, '', { max: hari() }) + '</div>' + bidang('Referensi', teksIn('fbyN', '', f.referensi, 'Nomor transaksi bank')) + '<div class="bidang"><span>Bukti ' + (tf ? 'transfer (wajib)' : '(opsional)') + '</span>' + fotoIn('fbyF', f.foto, 'Unggah bukti pembayaran') + '</div>' + tempatPesan, tombol('Batal', 'tutupDialog') + tombol('Simpan pembayaran', 'simpanBayar', null, 'utama', tahan), e(f.id));
}
INPUT.fbyN = v => { S.ui.fby.referensi = v; }; INPUT.fbyR = v => { S.ui.fby.jumlah = digit(v); }; AKSI.fbyC = x => { S.ui.fby.cara = x; gambarBayar(); }; INPUT.fbyT = v => { if (v) S.ui.fby.tanggal = v; gambarBayar(); }; INPUT.fbyF = (v, x, t) => bacaFoto(t, f => { S.ui.fby.foto = f; gambarBayar(); });
AKSI.simpanBayar = (x, t) => { const f = S.ui.fby; if (!(f.jumlah > 0)) return pesanD('Isi jumlah pembayaran.'); if (f.cara === 'Transfer' && !f.foto) return pesanD('Unggah bukti transfer.'); simpan('pengajuan.bayar', f, t, 'Pembayaran tercatat'); };

function tVendor() {
  const q = (S.ui.cari || '').toLowerCase(), f = S.ui.fv || '', a = V().vnd.filter(v => v.a), l = V().vnd.filter(v => (!q || (v.n + ' ' + v.rk).toLowerCase().indexOf(q) >= 0) && (!f || v.sr === f));
  return kpi([{ l: 'Vendor aktif', v: a.length }, { l: 'Rekening terverifikasi', v: a.filter(v => v.sr === 'TERVERIFIKASI').length, w: 'utama' }, { l: 'Menunggu verifikasi', v: a.filter(v => v.sr === 'MENUNGGU').length, w: 'tunggu-teks' }]) + '<div class="saring">' + cariDi('cariAnt', 'Cari nama vendor atau rekening...') + pilihIn('fv', '', f, [['', 'Semua status rekening'], ['TERVERIFIKASI', 'Terverifikasi'], ['MENUNGGU', 'Menunggu verifikasi']]) + '</div>' + (l.length ? tabel(['Nama vendor', 'Kontak', 'Rekening', 'Status rekening', '>Tempo', 'Pembayar tetap'], l.map(v => ({ a: 'formVendor', x: v.id, c: ['<b>' + e(v.n) + '</b>' + (v.kk ? '<small>' + e(v.kk) + '</small>' : '') + (v.a ? '' : ' ' + lencana('Nonaktif')), e(v.kt || '-'), v.rk ? '<b>' + e(v.bk + ' ' + v.rk) + '</b><small>a.n. ' + e(v.pr) + '</small>' : '-', v.sr === 'MENUNGGU' ? lencana('Menunggu verifikasi', 'tunggu') : v.sr ? lSt(v.sr) : '-', v.tp + ' hari', e(v.pt || 'Otomatis')] }))) : kosong('toko', 'Belum ada vendor yang sesuai.'));
}
INPUT.fv = v => { S.ui.fv = v; lepasFokus(); gambar(); };
AKSI.formVendor = (id, t) => {
  const v = id && vendor(id), pr = saya().peran;
  if (pr === 'finance') return v.sr === 'MENUNGGU' ? AKSI.verifVendor(id) : laci(v.n, '<div class="kotak">' + br('Kontak', e(v.kt || '-')) + br('Rekening', e(v.bk + ' ' + v.rk)) + br('Atas nama', e(v.pr)) + br('Tempo', v.tp + ' hari') + br('Pembayar tetap', e(v.pt)) + '</div>');
  const f = S.ui.fvd = v ? { id: v.id, nama: v.n, kontak: v.kt, bank: v.bk, rekening: v.rk, pemilik: v.pr, tempo: v.tp, pembayar: v.pt || 'Otomatis', keterangan: v.kk, aktif: !!v.a } : { nama: (t && t.dataset.p) || '', kontak: '', bank: '', rekening: '', pemilik: '', tempo: 14, pembayar: 'Otomatis', keterangan: '', aktif: true };
  laci(v ? 'Ubah vendor' : 'Tambah vendor', bidang('Nama vendor', teksIn('fvd', 'nama', f.nama, 'Sama seperti di nota')) + bidang('Jenis barang', teksIn('fvd', 'keterangan', f.keterangan, 'Contoh: sayuran dan rempah')) + bidang('Kontak', teksIn('fvd', 'kontak', f.kontak, 'Nama dan nomor telepon')) + '<div class="dua">' + bidang('Bank', teksIn('fvd', 'bank', f.bank, 'BCA')) + bidang('Nomor rekening', teksIn('fvd', 'rekening', f.rekening).replace('<input', '<input inputmode="numeric"')) + '</div>' + bidang('Nama pemilik rekening', teksIn('fvd', 'pemilik', f.pemilik)) + '<div class="dua">' + bidang('Tempo', angkaIn('fvd', 'tempo', f.tempo, 'hari')) + bidang('Pembayar tetap', pilihIn('fvd', 'pembayar', f.pembayar, [['Otomatis', 'Otomatis'], ['Owner', 'Owner']])) + '</div>' + (v ? bidang('Status', pilihIn('fvd', 'aktif', f.aktif ? '1' : '0', [['1', 'Aktif'], ['0', 'Nonaktif']])) : '') + info('', 'info', 'Rekening baru atau yang diubah harus diverifikasi finance atau pemilik sebelum dapat dibayar.') + tempatPesan, (v && v.sr === 'MENUNGGU' && pr === 'pemilik' ? tombol('Verifikasi rekening', 'verifVendor', v.id) : tombol('Batal', 'tutupDialog')) + tombol('Simpan vendor', 'simpanVendor', null, 'utama'));
};
INPUT.fvd = (v, k) => { S.ui.fvd[k] = k === 'tempo' ? num(v) || 0 : k === 'aktif' ? v === '1' : v; }; AKSI.simpanVendor = (x, t) => simpan('vendor.simpan', S.ui.fvd, t, 'Vendor tersimpan');
function tCocok() {
  const f = S.ui.fc || '', l = V().nota.filter(n => n.s === 'SELISIH' || n.l || (n.b !== 'LUNAS' && n.s !== 'COCOK')), utang = l.filter(n => n.b !== 'LUNAS');
  return kpi([{ l: 'Perlu pencocokan', v: l.length + ' nota' }, { l: 'Selisih', v: l.filter(n => n.s === 'SELISIH').length + ' nota', w: 'bahaya' }, { l: 'Terlambat', v: l.filter(n => n.l).length + ' nota', w: 'tunggu-teks' }, { l: 'Belum dibayar', v: rp(jml(utang, sisaN)) }]) + cip('fc', f, [['', 'Semua'], ['selisih', 'Selisih'], ['telat', 'Terlambat'], ['utang', 'Belum dibayar']]) + tabelNota(f === 'utang' ? utang : l.filter(n => !f || (f === 'selisih' ? n.s === 'SELISIH' : n.l)), 'Tidak ada nota yang perlu dicocokkan.') + '<p class="kecil redup">Buka nota untuk memperbaiki harga atau nomor bukti. Jumlah barang tidak dapat diubah.</p>';
}
AKSI.fc = x => { S.ui.fc = x; gambar(); };

/* ============================================================
 * UANG BELANJA (FINANCE DAN PEMILIK)
 * ============================================================ */
HAL.uang = () => isi(kepala('Uang Belanja', tombol(ik('tambah') + 'Serahkan uang belanja', 'formSerah', null, 'utama pas'), 'Kelola penyerahan dan penutupan uang belanja harian') + isiUang(), 'lebar');
function isiUang(dalam) {
  const l = V().uang, a = l.filter(x => x.s !== 'SELESAI'), rw = l.filter(x => x.s === 'SELESAI'), lama = a.find(x => x.t < hari()), T = ['DISERAHKAN', 'DITERIMA', 'DILAPORKAN', 'SELESAI'];
  const sesi = x => {
    const i = T.indexOf(x.s), nt = V().nota.filter(n => n.u === x.id);
    return '<div class="panel2 kanan2"><div class="kartu"><div class="baris"><div><div class="cipb"><span class="redup">' + tgl(x.t) + '</span>' + lSt(x.s) + '</div><h2>' + e(x.o) + '</h2><span class="kecil redup">Diserahkan oleh ' + e(x.g) + (x.w ? ' · diterima ' + e(x.w.slice(11)) : '') + '</span></div><div class="kanan"><span class="redup">Uang diserahkan</span><br><b class="besar">' + rp(x.j) + '</b></div></div>' + (x.pc ? info('tunggu', 'awas', 'Pengecualian: ' + e(x.pc)) : '') + '<div class="langk">' + T.map((t, j) => '<div class="' + (j <= i ? 'ok' : '') + '"><i></i>' + STATUS[t][0] + '</div>').join('') + '</div><hr class="pisah"><div class="tiga">' + dl('Nota tunai', rp(x.n)) + dl('Biaya lain', rp(x.b)) + dl('Sisa seharusnya', rp(x.r)) + '</div>' + (nt.length || x.by.length ? '<hr class="pisah">' + nt.map(n => '<button class="lbr" data-a="bukaNota" data-x="' + e(n.id) + '"><span><b>' + e(n.n) + '</b><small>' + e(n.no) + ' · ' + STATUS[n.s][0] + '</small></span><b>' + rp(n.tot) + '</b>' + ik('lanjut') + '</button>').join('') + x.by.map(b => '<div class="lbr"><span>' + e(b.n) + '<small>Biaya lain' + (b.c ? ' · ' + e(b.c) : '') + '</small></span><b>' + rp(b.j) + '</b></div>').join('') : '') + '</div>' +
      (x.s === 'DILAPORKAN' ? '<div class="kartu" data-tutup="' + e(x.id) + '">' + formTutup(x) + '</div>' : '<div class="kartu"><h3>Penutupan</h3><p class="redup">' + (x.s === 'DISERAHKAN' ? 'Menunggu petugas belanja mengonfirmasi uang diterima.' : 'Menunggu petugas belanja melaporkan sisa uang.') + '</p></div>') + '</div>';
  };
  return (dalam ? '<div>' + tombol(ik('tambah') + 'Serahkan uang belanja', 'formSerah', null, 'pas') + '</div>' : '') + (lama ? info('tunggu', 'awas', 'Uang belanja ' + tgl(lama.t) + ' belum ditutup. Tutup lebih dulu sebelum menyerahkan uang baru, atau isi alasan pengecualian.') : '') + (a.length ? a.map(sesi).join('') : kosong('uang', 'Tidak ada uang belanja yang sedang berjalan.')) + (rw.length ? '<h3>Riwayat uang belanja</h3>' + tabel(['Tanggal', 'Petugas', '>Diterima', '>Terpakai', '>Dikembalikan', '>Selisih', 'Status'], rw.map(x => ({ c: [tgl(x.t), e(x.o), rp(x.j), rp(x.n + x.b), rp(x.k), x.d ? '<span class="merahT">' + rp(x.d) + '</span>' + (x.a ? '<small>' + e(x.a) + '</small>' : '') : x.r < 0 ? 'Diganti ' + rp(-x.r) : rp(0), lSt(x.d ? 'SELISIH' : 'SELESAI')] }))) : '');
}
const fT = x => { const f = S.ui.ft || (S.ui.ft = {}); return f[x.id] || (f[x.id] = { k: x.r < 0 ? 0 : x.l, a: '' }); }, bedaU = x => bul((fT(x).k || 0) - Math.max(0, x.r));
const selisihT = x => { const d = bedaU(x); return d ? '<p class="kanan merahT"><b>' + (d < 0 ? 'Kurang ' : 'Lebih ') + rp(Math.abs(d)) + '</b></p>' + bidang('Alasan selisih (wajib)', teksIn('ftA', x.id, fT(x).a, 'Contoh: tambahan biaya parkir')) : lencana('Cocok', 'baik'); };
const siapTutup = x => bedaU(x) === 0 || fT(x).a.trim().length > 2;
const formTutup = x => '<h3>Penutupan uang belanja</h3><span class="redup">Hitung uang fisik yang dikembalikan petugas</span>' + br('Uang diterima', rp(x.j)) + br('Nota tunai', rp(x.n)) + br('Biaya lain', rp(x.b)) + '<hr class="pisah">' + (x.r < 0 ? info('tunggu', 'uang', 'Penggantian untuk petugas belanja <b>' + rp(-x.r) + '</b>') : br('Sisa seharusnya', rp(x.r)) + br('Dilaporkan petugas', rp(x.l)) + bidang('Uang dikembalikan', uangIn('ftK', x.id, fT(x).k)) + '<div class="ftS">' + selisihT(x) + '</div>') + tempatPesan + tombol('Tutup uang belanja', 'tutupUang', x.id, 'utama', !siapTutup(x));
const segarTutup = (id, penuh) => { const x = V().uang.find(y => y.id === id), w = document.querySelector('[data-tutup="' + CSS.escape(id) + '"]'); if (penuh) w.querySelector('.ftS').innerHTML = selisihT(x); w.querySelector('[data-a=tutupUang]').disabled = !siapTutup(x); };
const uangId = id => V().uang.find(y => y.id === id);
INPUT.ftK = (v, id) => { fT(uangId(id)).k = digit(v) || 0; segarTutup(id, 1); }; INPUT.ftA = (v, id) => { fT(uangId(id)).a = v; segarTutup(id); };
AKSI.tutupUang = (id, t) => { const f = fT(uangId(id)); simpan('uang.tutup', { id: id, kembali: f.k || 0, alasan: f.a }, t, 'Uang belanja ditutup'); };
AKSI.formSerah = () => { const p = V().ptg || []; if (!p.length) return roti('Belum ada akun petugas belanja. Pemilik dapat menambahkannya di Pengaturan.', 1); S.ui.fsr = { penerima: p[0].id, jumlah: 1000000, tanggal: hari(), alasan: '' }; gambarSerah(); };
function gambarSerah() {
  const f = S.ui.fsr, lama = V().uang.find(x => x.io === f.penerima && x.s !== 'SELESAI'), b = V().set.batasUang;
  dialog('Serahkan uang belanja', bidang('Penerima', pilihIn('fsrP', '', f.penerima, V().ptg.map(x => [x.id, x.n + ' - Petugas Belanja']))) + bidang('Jumlah', uangIn('fsrR', '', f.jumlah, 'jumbo')) + '<div class="cipw">' + [500000, 750000, 1000000].map(n => '<button class="cipt" data-a="fsrC" data-x="' + n + '" aria-pressed="' + (f.jumlah === n) + '">' + rp(n) + '</button>').join('') + '</div><div class="bidang"><span>Tanggal</span>' + tglSel('fsrT', '', f.tanggal, '', { max: hari(1) }) + '</div><div id="fsrB">' + batasU(f, b) + '</div>' + (lama ? info('tunggu', 'awas', 'Uang belanja ' + tgl(lama.t) + ' belum ditutup.') + bidang('Alasan pengecualian (wajib)', teksIn('fsrA', '', f.alasan, 'Contoh: belanja tambahan sore hari')) : '') + tempatPesan + aksi(tombol('Batal', 'tutupDialog'), tombol('Serahkan uang', 'kirimSerah', null, 'utama')));
}
const batasU = (f, b) => b !== null && f.jumlah > b ? info('tunggu', 'awas', 'Jumlah melebihi batas harian ' + rp(b) + '.') : '';
INPUT.fsrP = v => { S.ui.fsr.penerima = v; gambarSerah(); }; INPUT.fsrA = v => { S.ui.fsr.alasan = v; }; INPUT.fsrR = v => { S.ui.fsr.jumlah = digit(v); el('fsrB').innerHTML = batasU(S.ui.fsr, V().set.batasUang); }; INPUT.fsrT = v => { if (v) S.ui.fsr.tanggal = v; gambarSerah(); }; AKSI.fsrC = n => { S.ui.fsr.jumlah = +n; gambarSerah(); };
AKSI.kirimSerah = (x, t) => { const f = S.ui.fsr; if (!(f.jumlah > 0)) return pesanD('Isi jumlah uang.'); simpan('uang.serah', Object.assign({ yakin: 1 }, f), t, 'Uang belanja diserahkan'); };

/* ============================================================
 * GRAFIK RINGAN (SVG, tanpa pustaka)
 * ============================================================ */
const WARNA = ['#17573f', '#4f9a7b', '#a3dcc1', '#5f6b65', '#8a4442', '#c3ccc6', '#c98f3c'];
function grafik(kat, seri, o) {
  o = o || {}; const W = Math.max(luas() ? (o.kecil ? 460 : 960) : 320, kat.length * (o.damping ? 84 : 56) + 70), lb = (W - 70) / kat.length, mx = Math.max(1, ...kat.map((_, i) => o.damping ? Math.max(...seri.map(s => s.v[i])) : jml(seri, s => s.v[i]))), st = Math.pow(10, Math.floor(Math.log10(mx))), lang = [1, 2, 2.5, 5, 10].map(k => k * st).find(k => mx / k <= 4), at = Math.ceil(mx / lang) * lang, T = v => v / at * 160;
  let g = ''; for (let v = 0; v <= at * 1.001; v += lang) g += '<line x1="60" x2="' + W + '" y1="' + (180 - T(v)) + '" y2="' + (180 - T(v)) + '" class="gg"/><text x="54" y="' + (184 - T(v)) + '" text-anchor="end">' + jt(v) + '</text>';
  const kotak = (x, y, w, h, s, i) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + s.w + '"><title>' + e(kat[i] + ' · ' + s.n + ': ' + rp(s.v[i])) + '</title></rect>';
  kat.forEach((k, i) => {
    const x0 = 60 + i * lb; let dasar = 180;
    if (o.damping) { const w = Math.min(24, (lb - 16) / seri.length); seri.forEach((s, j) => { const h = T(s.v[i]); if (h > 0) g += kotak(x0 + lb / 2 - w * seri.length / 2 + j * w + 1, 180 - h, w - 2, h, s, i); }); }
    else { const w = Math.min(36, lb - 12); seri.forEach(s => { const h = T(s.v[i]); if (h > 0) { g += kotak(x0 + (lb - w) / 2, dasar - h, w, Math.max(1, h - 1.5), s, i); dasar -= h; } }); }
    if (kat.length <= 16 || i % 3 === 0) g += '<text x="' + (x0 + lb / 2) + '" y="202" text-anchor="middle">' + e(k.length > 12 ? k.slice(0, 11) + '…' : k) + '</text>';
  });
  return (seri.length > 1 ? '<div class="legenda">' + seri.map(s => '<span><i style="background:' + s.w + '"></i>' + e(s.n) + '</span>').join('') + '</div>' : '') + '<div class="grafik"><svg viewBox="0 0 ' + W + ' 212" style="width:' + W + 'px;max-width:' + (kat.length > 9 ? 'none' : '100%') + '" role="img" aria-label="' + e(o.l || 'Grafik') + '">' + g + '</svg></div>';
}
const mendatar = l => { const mx = Math.max(1, ...l.map(x => x[1])); return '<div class="mdr">' + l.map((x, i) => '<div><div class="baris"><b>' + e(x[0]) + '</b><span>' + (x[2] || rp(x[1])) + '</span></div><div class="bar"><i style="width:' + x[1] / mx * 100 + '%;opacity:' + (1 - Math.min(.6, i * .13)) + '"></i></div></div>').join('') + '</div>'; };
const kelBy = (l, f, n) => { const o = {}; l.forEach(x => { const k = f(x); o[k] = (o[k] || 0) + n(x); }); return o; }, urutBesar = o => Object.entries(o).sort((a, b) => b[1] - a[1]);

/* ============================================================
 * LAPORAN (PRD 5.8 dan 5.17)
 * ============================================================ */
const asalB = r => r[10] ? 'Belanja langsung' : brg(r[2]).o ? 'Olahan' : 'Gudang', /* Pengembalian mengurangi pemakaian divisi. */ keluarL = L => L.baris.filter(r => r[1] === 'KELUAR' || r[1] === 'KEMBALI').map(r => r[1] === 'KELUAR' ? r : r.map((x, i) => i === 3 || i === 4 ? -x : x)), nR = r => r[4];
const senin = t => geser(t, -((new Date(t + 'T00:00:00Z').getUTCDay() + 6) % 7));
const RAPOR = {
  harian(L) {
    const kel = keluarL(L), m = S.ui.mh || 'hari', ku = t => m === 'hari' ? t : m === 'minggu' ? senin(t) : L.dari, dv = V().set.divisi.filter(d => kel.some(r => r[5] === d)), hr = [...new Set(kel.map(r => ku(r[0])))].sort(), sel = kelBy(kel, r => ku(r[0]) + '|' + r[5], nR), asal = kelBy(kel, asalB, nR), tot = jml(kel, nR), nama = t => m === 'minggu' ? 'Minggu ' + tgl(t).slice(0, -5) : m === 'periode' ? 'Satu periode' : tgl(t), c = (t, d) => sel[t + '|' + d] || 0;
    const kaki = ['Total'].concat(dv.map(d => jml(hr, t => c(t, d))), tot);
    return {
      sembunyi: hr.length > 0,
      atas: segmen('mh', m, [['hari', 'Harian'], ['minggu', 'Mingguan'], ['periode', 'Satu periode']]) + kpi([{ l: 'Total pengambilan', v: rp(tot) }].concat(['Gudang', 'Olahan', 'Belanja langsung'].map(k => ({ l: k, v: rp(asal[k] || 0) })))) + (hr.length ? '<div class="kartu"><h3>Pengambilan per divisi</h3>' + grafik(hr.map(t => m === 'periode' ? 'Periode' : tgl(t).slice(0, -5)), dv.map(d => ({ n: d, w: WARNA[V().set.divisi.indexOf(d)], v: hr.map(t => c(t, d)) })), { l: 'Nilai pengambilan per divisi' }) + '</div><div class="kartu rapatb"><div class="baris"><h3>Ringkasan nominal</h3><span class="kecil redup">Klik nominal untuk rincian</span></div>' + tabel(['Tanggal'].concat(dv.map(d => '>' + d), '>Total'), hr.slice().reverse().map(t => ({ c: ['<b>' + nama(t) + '</b>'].concat(dv.map(d => c(t, d) ? '<button class="tautan" data-a="rincianH" data-x="' + t + '" data-p="' + e(d) + '">' + rp(c(t, d)) + '</button>' : '-'), '<b>' + rp(jml(dv, d => c(t, d))) + '</b>') })), { kaki: kaki.map((v, i) => i ? rp(v) : v) }) + '</div>' : ''),
      bagian: [{ judul: 'Ringkasan', kolom: [['Tanggal', 't']].concat(dv.map(d => [d, 'rp']), [['Total', 'rp']]), baris: hr.map(t => [nama(t)].concat(dv.map(d => c(t, d)), jml(dv, d => c(t, d)))), kaki: kaki }, { judul: 'Rincian', kolom: [['Tanggal', 'd'], ['Waktu', 't'], ['Bukti', 't'], ['Barang', 't'], ['Asal', 't'], ['Jumlah', 'n'], ['Satuan', 't'], ['Harga pokok', 'rp'], ['Nominal', 'rp'], ['Penerima', 't'], ['Divisi', 't']], baris: kel.map(r => [r[0], r[11], r[6], brg(r[2]).n, asalB(r), r[3], brg(r[2]).s, r[4] / r[3], r[4], r[7], r[5]]), kaki: ['Total', '', '', '', '', null, '', null, tot, '', ''] }]
    };
  },
  stok(L) {
    const o = {}; Object.keys(L.awal).forEach(k => { o[k] = L.awal[k].slice(); }); L.baris.forEach(r => { const a = o[r[2]] = o[r[2]] || [0, 0], t = MASUK[r[1]] ? 1 : -1; a[0] = bul(a[0] + t * r[3]); a[1] += t * r[4]; });
    const l = V().brg.filter(b => o[b.k] || (!b.l && !b.x)).map(b => { const a = o[b.k] || [0, 0]; return [b.k, b.n, katNama(b.c), b.r, a[0], b.s, b.m, a[0] > 0 ? a[1] / a[0] : 0, a[1]]; }), th = l.filter(x => x[4] > 0 && !x[8]).length;
    return { atas: th ? info('tunggu', 'awas', th + ' barang belum memiliki harga, jadi total di bawah belum lengkap.') : '', bagian: [{ judul: 'Posisi stok', kolom: [['Kode', 't'], ['Barang', 't'], ['Kategori', 't'], ['Rak', 't'], ['Stok', 'n'], ['Satuan', 't'], ['Minimum', 'n'], ['Harga pokok', 'rp'], ['Nilai', 'rp']], baris: l, kaki: ['Total', '', '', '', null, '', null, null, jml(l, x => x[8])] }] };
  },
  mutasi(L) { const k = S.ui.mk; return { atas: '<div class="saring"><button class="masuk" data-a="pilihMut"><span style="flex:1">' + (k ? e(brg(k).n) : 'Semua barang') + '</span>' + ik('buka') + '</button>' + (k ? tombol('Tampilkan semua', 'semuaMut', null, 'pas') : '') + '</div>', bagian: [{ judul: 'Mutasi barang', kolom: [['Tanggal', 'd'], ['Jenis', 't'], ['Barang', 't'], ['Jumlah', 'n'], ['Satuan', 't'], ['Nilai', 'rp'], ['Divisi', 't'], ['Pihak', 't'], ['Bukti', 't']], baris: L.baris.filter(r => !k || r[2] === k).map(r => { const t = MASUK[r[1]] ? 1 : -1; return [r[0], jenisB(r), brg(r[2]).n, t * r[3], brg(r[2]).s, t * r[4], r[5], r[7], r[6]]; }) }] }; },
  divisi(L) {
    const f = S.ui.rd || '', dv = V().set.divisi.filter(d => !f || d === f), kel = keluarL(L).filter(r => dv.indexOf(r[5]) >= 0), g = dv.map(d => jml(kel.filter(r => r[5] === d && !r[10]), nR)), b = dv.map(d => jml(kel.filter(r => r[5] === d && r[10]), nR)), tg = jml(g, x => x), tb = jml(b, x => x), brs = {};
    kel.forEach(r => { const k = r[5] + '|' + r[2], x = brs[k] = brs[k] || [r[5], brg(r[2]).n, 0, brg(r[2]).s, 0]; x[2] = bul(x[2] + r[3]); x[4] += r[4]; });
    return { atas: '<div class="saring"><div>' + pilihIn('rd', '', f, [['', 'Semua divisi']].concat(V().set.divisi.map(d => [d, d]))) + '</div></div>' + kpi([{ l: 'Total pemakaian', v: rp(tg + tb) }, { l: 'Dari gudang', v: rp(tg) }, { l: 'Belanja langsung', v: rp(tb) }]) + '<div class="kartu"><h3>Perbandingan pemakaian per divisi</h3>' + grafik(dv, [{ n: 'Dari gudang', w: WARNA[0], v: g }, { n: 'Belanja langsung', w: '#95d4b5', v: b }], { damping: 1, l: 'Pemakaian per divisi' }) + '</div>', bagian: [{ judul: 'Per divisi', kolom: [['Divisi', 't'], ['Dari gudang', 'rp'], ['Belanja langsung', 'rp'], ['Total', 'rp']], baris: dv.map((d, i) => [d, g[i], b[i], g[i] + b[i]]), kaki: ['Total', tg, tb, tg + tb] }, { judul: 'Per barang', kolom: [['Divisi', 't'], ['Barang', 't'], ['Jumlah', 'n'], ['Satuan', 't'], ['Nilai', 'rp']], baris: Object.values(brs).sort((x, y) => y[4] - x[4]) }] };
  },
  harga(L) {
    const k = {}; L.baris.filter(r => r[1] === 'MASUK').forEach(r => { const a = k[r[2]] = k[r[2]] || [0, 0]; a[0] += r[3]; a[1] += r[4]; });
    return { atas: '', bagian: [{ judul: 'Kontrol harga', kolom: [['Kode', 't'], ['Barang', 't'], ['Satuan', 't'], ['Rata-rata periode lalu', 'rp'], ['Jumlah beli', 'n'], ['Rata-rata periode ini', 'rp'], ['Selisih', 'rp'], ['Perubahan', 'p'], ['Status', 't']], baris: Object.keys(k).map(c => { const b = brg(c), n = k[c][1] / k[c][0], a = L.lalu[c] ? L.lalu[c][1] / L.lalu[c][0] : null; return [c, b.n, b.s, a, k[c][0], n, a === null ? null : n - a, a ? n / a - 1 : null, a === null ? 'Belum ada pembanding' : Math.abs(n - a) < .005 ? 'Tetap' : n > a ? 'Naik' : 'Turun']; }).sort((x, y) => (y[7] || 0) - (x[7] || 0)) }] };
  },
  menipis() { return { atas: '', bagian: [{ judul: 'Stok menipis', kolom: [['Kode', 't'], ['Barang', 't'], ['Rak', 't'], ['Stok', 'n'], ['Minimum', 'n'], ['Satuan', 't'], ['Status', 't'], ['Tindakan', 't']], baris: menipis().map(b => [b.k, b.n, b.r, b.q, b.m, b.s, b.q <= 0 ? 'Habis' : 'Menipis', b.o ? 'Perlu diproduksi' : 'Perlu dibeli']) }] }; },
  produksi(L) { return { atas: '', bagian: [{ judul: 'Produksi dan resep', kolom: [['Batch', 't'], ['Tanggal', 'd'], ['Produk', 't'], ['Target', 'n'], ['Hasil', 'n'], ['Satuan', 't'], ['Selisih hasil', 'p'], ['Selisih bahan', 'p'], ['Biaya', 'rp'], ['Alasan', 't'], ['Status', 't']], baris: L.bch.filter(b => b.t <= L.sampai).map(b => { const r = V().rsp.find(x => x.id === b.r), h = b.hs.find(x => x.k === b.k), std = r ? jml(r.b, x => x.j * b.j / r.j) : null; return [b.id, b.t, brg(b.k).n, b.j, h ? h.j : null, brg(b.k).s, h && b.j ? h.j / b.j - 1 : null, std ? jml(b.b, x => x.j) / std - 1 : null, jml(L.baris.filter(x => x[8] === b.id && x[1] === 'PROD-MASUK'), nR), b.a, b.v === 'SELESAI' ? 'Selesai' : 'Berjalan']; }) }] }; },
  waste(L) { const l = L.wst.filter(w => w.t <= L.sampai), ok = l.filter(w => w.s === 'DISETUJUI'); return { atas: ok.length ? '<div class="kisi2"><div class="kartu"><h3>Per penyebab</h3>' + mendatar(urutBesar(kelBy(ok, w => w.p, w => w.v))) + '</div><div class="kartu"><h3>Per bagian</h3>' + mendatar(urutBesar(kelBy(ok, w => w.d, w => w.v))) + '</div></div>' : '', bagian: [{ judul: 'Waste', kolom: [['Tanggal', 'd'], ['Nomor', 't'], ['Bagian', 't'], ['Barang', 't'], ['Jumlah', 'n'], ['Satuan', 't'], ['Penyebab', 't'], ['Alasan', 't'], ['Nilai', 'rp'], ['Status', 't']], baris: l.map(w => [w.t, w.id, w.d, brg(w.k).n, w.j, brg(w.k).s, w.p, w.a, w.v, STATUS[w.s][0]]), kaki: ['Disetujui', '', '', '', null, '', '', '', jml(ok, w => w.v), ''] }] }; },
  opname(L) { return { atas: '', bagian: [{ judul: 'Selisih opname', kolom: [['Tanggal', 'd'], ['Nomor', 't'], ['Barang', 't'], ['Stok buku', 'n'], ['Stok fisik', 'n'], ['Selisih', 'n'], ['Satuan', 't'], ['Alasan', 't'], ['Status', 't'], ['Disetujui', 't']], baris: L.opn.filter(x => x.t <= L.sampai && Math.abs(x.f - x.b) > 1e-6).map(x => [x.t, x.id, brg(x.k).n, x.b, x.f, bul(x.f - x.b), brg(x.k).s, x.a, STATUS[x.s][0], x.p]) }] }; },
  closing(L) { const l = tutupL(L); return { atas: l.length > 1 ? '<div class="kartu"><h3>Tren aset bulanan</h3>' + grafik(l.map(c => namaP(c.p).slice(0, 3)), [{ n: 'Aset akhir', w: WARNA[0], v: l.map(c => c.z) }]) + '</div>' : '', bagian: [{ judul: 'Rekap closing', kolom: [['Periode', 't'], ['Aset awal', 'rp'], ['Pembelian', 'rp'], ['Koreksi tambah', 'rp'], ['Koreksi kurang', 'rp'], ['Keluar divisi', 'rp'], ['Aset akhir', 'rp'], ['Ditutup', 't'], ['Oleh', 't']], baris: l.map(c => [namaP(c.p), c.aa, c.b, c.kt, c.kk, c.k, c.z, c.w, c.o]) }] }; }
};
/* ---------- Laporan harian: pengambilan, pendapatan, dan persentase ---------- */
const UN = () => V().set.unit, unitDari = d => Object.keys(UN()).find(n => UN()[n].indexOf(d) >= 0);
const pdtDari = (L, t, n) => { const x = L.pdt.find(p => p.t === t && p.u === n); return x ? x.j : null; }, hrDari = (L, t, n) => L.hr[t + '|' + n] || [0, 0], bagi = (a, b) => b > 0 ? a / b : null;
/** Alasan sebuah baris tidak ikut persentase, atau kosong bila ikut. */
function takHitung(r) { const b = brg(r[2]), pr = /^(PROD-KELUAR|RETUR-PROD)$/.test(r[1]); return b.np ? 'Tidak dihitung' : V().set.bahan ? (b.o ? 'Sudah dihitung saat produksi' : '') : pr ? 'Dihitung saat hasil diambil' : ''; }
const tglLap = L => { const x = S.ui.hrT; return x && x >= L.dari && x <= L.sampai ? x : S.ui.hrT = hari() < L.sampai ? hari() : L.sampai; };
const CARA_L = ['', 'Kas kecil', 'Transfer owner', 'Dibayar petugas'];
RAPOR.persen = L => {
  const m = S.ui.hrM || 'hari', alih = segmen('hrM', m, [['hari', 'Per hari'], ['bulan', 'Rekap bulan']]); if (m === 'bulan') { const x = rekapPersen(L); x.atas = alih + x.atas; return x; }
  const t = tglLap(L), dv = Object.keys(UN()).concat(V().set.divisi.filter(d => !unitDari(d))), u = dv.indexOf(S.ui.hrU) >= 0 ? S.ui.hrU : dv[0], punya = !!UN()[u], ang = punya ? UN()[u] : [u], G = {}, urut = ang.concat(u === 'Kitchen' ? ['Produksi'] : [], ['Belanja petugas']);
  L.baris.forEach(r => {
    if (r[0] !== t) return; const pr = r[1] === 'PROD-KELUAR' || r[1] === 'RETUR-PROD', kl = r[1] === 'KELUAR' || r[1] === 'KEMBALI'; if (!(pr ? u === 'Kitchen' : kl && ang.indexOf(r[5]) >= 0)) return;
    const s = MASUK[r[1]] ? -1 : 1, k = r[10] && r[10] !== 2 ? 'Belanja petugas' : pr ? 'Produksi' : r[5], tak = punya ? takHitung(r) : ''; (G[k] = G[k] || []).push([brg(r[2]).n, s * r[3], brg(r[2]).s, r[4] / r[3], s * r[4], [CARA_L[r[10]], k === 'Belanja petugas' && u === 'Kitchen' ? 'untuk ' + (pr ? 'Produksi' : r[5]) : '', r[1] === 'KEMBALI' ? 'Dikembalikan atau dibatalkan' : r[1] === 'RETUR-PROD' ? 'Dikembalikan' : '', r[12] ? 'dicatat ' + tgl(r[12]) : '', tak].filter(Boolean).join(', '), tak ? 1 : 0, r[10]]);
  });
  const bagian = urut.filter(k => G[k]).map(k => ({ judul: k, kolom: [['No', 't'], ['Nama barang', 't'], ['Jumlah', 'n'], ['Satuan', 't'], ['Harga', 'rp'], ['Jumlah harga', 'rp'], ['Keterangan', 't']], baris: G[k].map((x, i) => [i + 1].concat(x.slice(0, 6))), warna: G[k].map(x => x[7] === 2 ? 'k' : x[7] === 3 ? 'm' : ''), kaki: ['', 'Total ' + k, null, '', null, jml(G[k].filter(x => !x[6]), x => x[4]), ''] }));
  const semua = [].concat(...Object.values(G)), tot = jml(semua.filter(x => !x[6]), x => x[4]), lain = jml(semua.filter(x => x[6]), x => x[4]), p = punya ? pdtDari(L, t, u) : null, ps = bagi(tot, p), isiP = /^(pemilik|finance)$/.test(saya().peran);
  if (semua.length || p !== null) bagian.push({ judul: 'Ringkasan ' + u, kolom: [['Total pengambilan', 'rp']].concat(punya ? [['Pendapatan', 'rp'], ['Persentase', 'p'], ['Tidak dihitung', 'rp']] : []), baris: [[tot].concat(punya ? [p, ps, lain] : [])] });
  const sb = [['Dari gudang', 0], ['Transfer owner', 2], ['Dibayar petugas belanja', 3], ['Kas kecil', 1]].map(s => [s[0], jml(semua.filter(x => !x[6] && x[7] === s[1]), x => x[4]), s[1]]).filter(s => s[1]);
  if (sb.some(s => s[2])) bagian.push({ judul: 'Menurut sumber', kolom: [['Sumber', 't'], ['Jumlah harga', 'rp']], baris: sb.map(s => s.slice(0, 2)), warna: sb.map(s => s[2] === 2 ? 'k' : s[2] === 3 ? 'm' : ''), kaki: ['Total', tot] });
  const atas = alih + '<div class="saring"><div>' + tglSel('hrT', '', t, '', { min: L.dari, max: hari() < L.sampai ? hari() : L.sampai, l: 'Tanggal laporan' }) + '</div><div>' + pilihIn('hrU', '', u, dv.map(d => [d, d === 'Kitchen' ? 'Kitchen, Dapur 2, Produksi' : d])) + '</div>' + (punya && isiP ? tombol(ik('uang') + (p === null ? 'Isi pendapatan' : 'Ubah pendapatan'), 'kePdt', t, 'pas') : '') + '</div>' +
    kpi([{ l: 'Total pengambilan', v: rp(tot), s: lain ? rp(lain) + ' tidak dihitung' : '' }].concat(punya ? [{ l: 'Pendapatan', v: p === null ? '-' : rp(p), s: p === null ? 'Belum diisi Finance' : '' }, { l: 'Persentase', v: ps === null ? '-' : tampilNilai(ps, 'p'), u: 1, s: 'pengambilan dibanding pendapatan' }] : [])) + (punya && lain ? '<p class="kecil redup">Kemasan, kebersihan, dan perlengkapan tidak masuk persentase. Aturannya bisa diubah per barang di Stok Barang.</p>' : '');
  return { judul: 'Pengambilan ' + u, sub: tgl(t), atas: atas, bagian: bagian };
};
INPUT.hrT = v => { if (v) S.ui.hrT = v; lepasFokus(); gambar(); }; INPUT.hrU = v => { S.ui.hrU = v; lepasFokus(); gambar(); }; AKSI.hrM = x => { S.ui.hrM = x; gambar(); };
/** Satu baris per tanggal. Persentase total hanya memakai hari yang pendapatannya sudah diisi. */
function rekapPersen(L) {
  const u = Object.keys(UN()), hr = [...new Set(Object.keys(L.hr).map(k => k.split('|')[0]).concat(L.pdt.map(p => p.t)))].sort(), T = {}; u.forEach(n => { T[n] = [0, 0, 0]; });
  const baris = hr.map(t => [t].concat(...u.map(n => { const b = hrDari(L, t, n)[0], p = pdtDari(L, t, n); T[n][0] += b; if (p !== null) { T[n][1] += p; T[n][2] += b; } return [b, p, bagi(b, p)]; }))), krg = u.filter(n => hr.some(t => t < hari() && pdtDari(L, t, n) === null));
  return { judul: 'Persentase pengambilan', atas: kpi(u.map((n, i) => ({ l: 'Persentase ' + n, v: T[n][1] ? tampilNilai(T[n][2] / T[n][1], 'p') : '-', u: !i, s: rp(T[n][2]) + ' dari ' + rp(T[n][1]) }))) + (krg.length ? info('tunggu', 'awas', 'Ada hari yang pendapatan ' + krg.join(' dan ') + ' belum diisi. Hari itu belum masuk persentase total.') : ''),
    bagian: [{ judul: 'Rekap harian', kolom: [['Tanggal', 'd']].concat(...u.map(n => [['Pengambilan ' + n, 'rp'], ['Pendapatan ' + n, 'rp'], ['% ' + n, 'p']])), baris: baris, kaki: ['Total'].concat(...u.map(n => [T[n][0], T[n][1], bagi(T[n][2], T[n][1])])) }] };
}
/* ---------- Pendapatan harian: diisi Finance atau pemilik ---------- */
Object.defineProperty(JUDUL, 'pendapatan', { get: () => saya() && saya().peran === 'finance' ? undefined : () => ['Pendapatan harian'] }); // menu utama untuk Finance, halaman lanjutan untuk pemilik
AKSI.kePdt = t => { S.ui.pd = { t: t || hari() }; S.ui.per = periodeDari(S.ui.pd.t); if (S.hal === 'pendapatan') { gambar(); el('layar').scrollTop = 0; } else ke('pendapatan'); };
HAL.pendapatan = () => {
  const f = S.ui.pd || (S.ui.pd = { t: hari() }), p = periodeDari(f.t); S.ui.per = p; const L = Lap(awalP(p), akhirP(p)), u = Object.keys(UN()), tutup = p < V().set.tertua, krg = V().set.pdt || [];
  const kp = kepala(saya().peran === 'finance' ? 'Pendapatan harian' : 'Persentase', unduhan('uPdt'), 'Dibandingkan dengan pengambilan barang pada tanggal yang sama'); if (!L) return isi(kp + muatLap, 'lebar'); const x = rekapPersen(L);
  return isi(kp + (krg.length ? '<div class="kartu rapatb"><b>Belum lengkap</b><div class="saring">' + krg.map(t => tombol(tgl(t), 'kePdt', t, 'pas')).join('') + '</div></div>' : '') +
    '<div class="kartu form"><div class="kisi3">' + '<div class="bidang"><span>Tanggal</span>' + tglSel('pdT', '', f.t, '', { min: V().set.mulai, max: hari(), l: 'Tanggal pendapatan' }) + '</div>' + (tutup ? '' : u.map(n => bidang('Pendapatan ' + n, uangIn('pdJ', n, f[n] !== undefined ? f[n] : pdtDari(L, f.t, n)))).join('')) + '</div><div class="kisi2" id="pdHit">' + hitPdt(L) + '</div>' + (tutup ? info('', 'kunci', 'Periode ini sudah ditutup, jadi pendapatannya tidak dapat diubah.') : tempatPesan + aksi(tombol('Simpan pendapatan', 'simpanPdt', null, 'utama'))) + '</div>' +
    '<div class="saring"><div>' + periodeSelPd(p) + '</div></div>' + x.atas + x.bagian.map(b => b.baris.length ? '<div class="kartu rapatb"><h3>' + e(b.judul) + '</h3>' + tabelRapor(b) + '</div>' : kosong('laporan', 'Belum ada pengambilan pada periode ini.')).join(''), 'lebar');
};
const periodeSelPd = p => pilihIn('pdP', '', p, daftarP());
const hitPdt = L => { const f = S.ui.pd; return Object.keys(UN()).map(n => { const b = hrDari(L, f.t, n)[0], j = f[n] !== undefined ? f[n] : pdtDari(L, f.t, n), q = bagi(b, j); return '<div class="kotak"><div class="baris"><b>' + e(n) + '</b><b>' + (q === null ? '-' : tampilNilai(q, 'p')) + '</b></div><span class="kecil redup">Pengambilan ' + rp(b) + '</span></div>'; }).join(''); };
const lapPd = () => { const p = periodeDari(S.ui.pd.t); return Lap(awalP(p), akhirP(p)); };
INPUT.pdT = v => { if (v) S.ui.pd = { t: v }; lepasFokus(); gambar(); }; INPUT.pdP = v => { const z = akhirP(v); S.ui.pd = { t: z < hari() ? z : hari() }; lepasFokus(); gambar(); };
INPUT.pdJ = (v, n) => { S.ui.pd[n] = digit(v); const L = lapPd(); if (L) el('pdHit').innerHTML = hitPdt(L); };
AKSI.simpanPdt = (x, t) => {
  const f = S.ui.pd, L = lapPd(), n = {}; if (!L) return; Object.keys(UN()).forEach(k => { if (f[k] !== undefined && f[k] !== pdtDari(L, f.t, k)) n[k] = f[k]; }); if (!Object.keys(n).length) return pesanD('Isi pendapatan lebih dulu.');
  simpan('pendapatan.simpan', { t: f.t, nilai: n }, t, () => { Object.keys(n).forEach(k => { L.pdt = L.pdt.filter(p => p.t !== f.t || p.u !== k); if (n[k] !== null) L.pdt.push({ t: f.t, u: k, j: n[k], o: saya().nama || '', w: '' }); }); S.ui.pd = { t: f.t }; gambar(); roti('Pendapatan ' + tgl(f.t) + ' tersimpan'); });
};
AKSI.uPdt = (j, t) => { const L = lapPd(); if (L) { const p = periodeDari(S.ui.pd.t); unduhRapor(Object.assign(rekapPersen(L), { sub: namaP(p) }), j, t); } };
const tutupL = L => L.closing.filter(c => c.s === 'TUTUP').sort((a, b) => a.p < b.p ? -1 : 1);
const RAPOR_F = {
  beli(L) { const l = L.nota, t = jml(l, n => n.tot), d = jml(l, n => n.d); return { atas: kpi([{ l: 'Total pembelian', v: rp(t), s: l.length + ' nota' }, { l: 'Sudah dibayar', v: rp(d), w: 'utama', s: t ? tampilNilai(d / t, 'p') + ' dari total' : '' }, { l: 'Belum dibayar', v: rp(t - d), w: 'bahaya' }]), bagian: [{ judul: 'Pembelian', kolom: [['Tanggal', 'd'], ['Nomor', 't'], ['Penjual', 't'], ['Barang', 't'], ['Total', 'rp'], ['Dibayar', 'rp'], ['Sisa', 'rp'], ['Status', 't']], baris: l.map(n => [n.t, n.no, n.n, n.i.map(i => brg(i.k).n).join(', '), n.tot, n.d, sisaN(n), STATUS[n.b][0]]), kaki: ['Total', '', '', '', t, d, t - d, ''] }] }; },
  bayar(L) { const l = []; L.aju.forEach(p => gabungByr(p.b).forEach(b => { if (b.t >= L.dari && b.t <= L.sampai) l.push([b.t, p.id, vendor(p.v).n, b.c, b.r, b.o, b.j]); })); return { atas: '', bagian: [{ judul: 'Pembayaran', kolom: [['Tanggal', 'd'], ['Pengajuan', 't'], ['Vendor', 't'], ['Cara', 't'], ['Referensi', 't'], ['Dicatat oleh', 't'], ['Jumlah', 'rp']], baris: l.sort((a, b) => a[0] < b[0] ? -1 : 1), kaki: ['Total', '', '', '', '', '', jml(l, x => x[6])] }] }; },
  utang() { const l = V().nota.filter(n => n.b !== 'LUNAS').sort((a, b) => (a.jt || '9') < (b.jt || '9') ? -1 : 1); return { atas: '', bagian: [{ judul: 'Utang tempo', kolom: [['Jatuh tempo', 'd'], ['Nomor', 't'], ['Penjual', 't'], ['Pengajuan', 't'], ['Total', 'rp'], ['Sisa', 'rp'], ['Keterangan', 't']], baris: l.map(n => [n.jt, n.no, n.n, n.aj, n.tot, sisaN(n), n.jt && n.jt < hari() ? 'Lewat jatuh tempo' : '']), kaki: ['Total', '', '', '', null, jml(l, sisaN), ''] }] }; },
  uang(L) { return { atas: '', bagian: [{ judul: 'Uang belanja', kolom: [['Tanggal', 'd'], ['Petugas', 't'], ['Diterima', 'rp'], ['Nota tunai', 'rp'], ['Biaya lain', 'rp'], ['Sisa seharusnya', 'rp'], ['Dikembalikan', 'rp'], ['Selisih', 'rp'], ['Alasan', 't'], ['Status', 't']], baris: L.uang.map(x => [x.t, x.o, x.j, x.n, x.b, x.r, x.k, x.d, x.a, STATUS[x.s][0]]) }] }; }
};
const TABL = [['persen', 'Laporan harian'], ['harian', 'Pengambilan harian'], ['stok', 'Posisi stok'], ['mutasi', 'Mutasi barang'], ['divisi', 'Pemakaian divisi'], ['harga', 'Kontrol harga'], ['menipis', 'Stok menipis'], ['produksi', 'Produksi dan resep'], ['waste', 'Waste'], ['opname', 'Selisih opname'], ['closing', 'Rekap closing']], TABLF = [['beli', 'Pembelian'], ['bayar', 'Pembayaran'], ['utang', 'Utang tempo'], ['uang', 'Uang belanja']];
function raporKini() { const f = saya().peran === 'finance', T = f ? TABLF : TABL, t = T.some(x => x[0] === S.ui.tabL) ? S.ui.tabL : T[0][0], p = pilihP(), L = lapKini(); return { t: t, T: T, p: p, r: L && Object.assign({ judul: 'Laporan ' + T.find(x => x[0] === t)[1], sub: tgl(awalP(p)) + ' - ' + tgl(akhirP(p)) }, (f ? RAPOR_F : RAPOR)[t](L)) }; }
HAL.laporan = () => {
  const x = raporKini(), r = x.r;
  return isi(kepala('Laporan', unduhan('uLaporan')) + garisTab('tabL', x.t, x.T) + '<div class="saring"><div>' + periodeSel() + '</div><span class="redup" style="align-self:center">' + tgl(awalP(x.p)) + ' s.d. ' + tgl(akhirP(x.p)) + (kelola() && sementara(x.p) ? ' ' + lencana('Sementara', 'tunggu') : '') + '</span></div>' + (!r ? muatLap : r.atas + (r.sembunyi ? '' : r.bagian.map(b => b.baris.length ? '<div class="kartu rapatb"><h3>' + e(b.judul) + '</h3>' + tabelRapor(b) + '</div>' : '').join('') || kosong('laporan', 'Belum ada data pada periode ini.'))), 'lebar');
};
AKSI.tabL = x => { S.ui.tabL = x; gambar(); el('layar').scrollTop = 0; }; AKSI.mh = x => { S.ui.mh = x; gambar(); }; INPUT.rd = v => { S.ui.rd = v; lepasFokus(); gambar(); };
AKSI.pilihMut = () => pilihBarang('Pilih barang', () => true, b => { S.ui.mk = b.k; gambar(); }); AKSI.semuaMut = () => { S.ui.mk = ''; gambar(); }; AKSI.uLaporan = (j, t) => { const x = raporKini(); if (x.r) unduhRapor(x.r, j, t); };
AKSI.rincianH = (t, tb) => {
  const d = tb.dataset.p, L = lapKini(), m = S.ui.mh || 'hari', l = keluarL(L).filter(r => r[5] === d && (m === 'periode' || (m === 'hari' ? r[0] === t : senin(r[0]) === t)));
  laci('Pengambilan ' + d, l.map(r => '<div><div class="baris"><b>' + e(brg(r[2]).n) + '</b>' + lencana(asalB(r), r[10] ? 'tunggu' : 'lembut') + '</div><div class="kecil redup">' + (m === 'hari' ? '' : tgl(r[0]) + ' · ') + e(r[11]) + ' · ' + e(r[6]) + ' · Penerima: ' + e(r[7]) + '</div><div class="baris"><span>' + nf(r[3]) + ' ' + e(brg(r[2]).s) + ' × ' + rp(r[4] / r[3]) + '</span><b>' + rp(r[4]) + '</b></div></div>').join('<hr class="pisah">'), '<div style="flex:1">' + br('Total ' + e(d), '<span class="besar">' + rp(jml(l, nR)) + '</span>') + '</div>', (m === 'periode' ? namaP(pilihP()) : tgl(t)) + ' · ' + l.length + ' transaksi');
};

/* ============================================================
 * DASHBOARD PEMILIK
 * ============================================================ */
HAL.dashboard = () => {
  const p = pilihP(), kini = p === periodeDari(hari()), L = lapKini(), v = V(), kat = {}, nh = v.brg.filter(tanpaHarga).length, tambah = (k, n) => { const c = brg(k).c; kat[c] = (kat[c] || 0) + n; };
  const kp = bannerAwal() + (v.set.tertua < periodeDari(hari()) ? banner('Periode ' + namaP(v.set.tertua) + ' belum ditutup. Nilai periode berikutnya masih sementara.', 'menu', 'closing') : '') + kepala('Dashboard', '<div class="unduh"><div>' + periodeSel() + '</div>' + tombol(ik('unduh') + 'Laporan', 'menu', 'laporan', 'pas') + '</div>', tgl(awalP(p)) + ' - ' + tgl(akhirP(p)));
  if (!L && !kini) return isi(kp + muatLap, 'lebar');
  if (kini) v.brg.forEach(b => tambah(b.k, b.v)); else { Object.keys(L.awal).forEach(k => tambah(k, L.awal[k][1])); L.baris.forEach(r => tambah(r[2], (MASUK[r[1]] ? 1 : -1) * r[4])); }
  const hp = kat.HP || 0, gd = jml(Object.keys(kat).filter(c => c !== 'HP'), c => kat[c]), wip = L ? Math.max(0, L.wip[1]) : null, tot = gd + hp + (wip || 0), sm = sementara(p) || (kini && nh), cl = L ? tutupL(L).slice(-11) : [];
  const naik = L ? RAPOR.harga(L).bagian[0].baris.filter(x => x[8] === 'Naik').slice(0, 5) : [], ws = L ? urutBesar(kelBy(L.wst.filter(w => w.s === 'DISETUJUI' && w.t <= L.sampai), w => w.p, w => w.v)) : [], dv = L ? urutBesar(kelBy(keluarL(L), r => r[5] || 'Tanpa divisi', nR)) : [];
  const perlu = (n, t, a, x, w) => '<button class="kartu rapat" data-a="' + a + '" data-x="' + x + '"><div class="baris" style="width:100%"><b class="besar"' + (w && n ? ' style="color:var(--bahaya)"' : '') + '>' + n + '</b>' + ik('lanjut') + '</div><span class="redup">' + t + '</span></button>', kos = (t, i) => '<div class="kosongk">' + ik(i) + '<span>' + t + '</span></div>', kt = (t, h, x) => '<div class="kartu"><div class="baris"><h3>' + t + '</h3>' + (x || '') + '</div>' + h + '</div>';
  return isi(kp + kpi([{ u: 1, l: 'Total aset persediaan', v: rp(tot), s: sm ? 'Sementara' + (kini && nh ? ', ' + nh + ' barang belum ada harga' : '') : 'Termasuk bahan dalam proses' }, { l: 'Bahan dan barang gudang', v: rp(gd) }, { l: 'Hasil produksi', v: rp(hp) }, { l: 'Bahan dalam proses', v: wip === null ? '…' : rp(wip), s: L && !wip ? 'Tidak ada batch berjalan' : '' }]) +
    '<h3>Perlu ditindaklanjuti</h3><div class="kisi4">' + (v.perlu.harga ? perlu(v.perlu.harga, 'Barang tanpa harga', 'ke', 'kurang') : '') + (v.perlu.bukti ? perlu(v.perlu.bukti, 'Nomor bukti kosong', 'ke', 'kurang') : '') + perlu(v.brg.filter(b => !b.l && !b.x && b.q <= 0).length, 'Barang habis', 'lihatStok', 'habis', 1) + perlu(Object.keys(opnTunggu()).length + wasteP().length, 'Persetujuan menunggu', 'menu', saya().peran === 'pemilik' || v.set.delegasi ? 'persetujuan' : Object.keys(opnTunggu()).length ? 'opname' : 'waste') + perlu(v.aju.filter(a => a.p === 'OWNER' && ajuBuka(a)).length, 'Tagihan perlu dibayar', 'keAju', '') + perlu(v.nota.filter(n => n.s === 'SELISIH').length, 'Nota selisih', 'keCocok', '') + '</div>' +
    (L ? '<div class="kisi2">' + kpi([{ l: 'Pembelian periode ini', v: rp(jml(L.baris.filter(r => r[1] === 'MASUK'), nR)) }]) + kpi([{ l: 'Keluar ke divisi', v: rp(jml(keluarL(L), nR)) }]) + '</div>' : '') + nilaiKat(kat) + '<div class="kisi2 penuh">' + kt('Tren aset bulanan', cl.length ? grafik(cl.map(c => namaP(c.p).slice(0, 3)).concat(kini ? 'Kini' : []), [{ n: 'Aset', w: WARNA[0], v: cl.map(c => c.z).concat(kini ? tot : []) }], { l: 'Tren aset bulanan', kecil: 1 }) : kos('Tren tampil setelah closing pertama', 'laporan')) + kt('Pemakaian per divisi', dv.length ? mendatar(dv) : kos('Belum ada pemakaian divisi pada periode ini', 'olahan')) + kt('Waste per penyebab', ws.length ? mendatar(ws) : kos('Belum ada waste pada periode ini', 'buang')) +
    kt('Kenaikan harga beli', naik.length ? naik.map(x => '<div class="baris"><div><b>' + e(x[1]) + '</b><div class="kecil redup">' + rp(x[3]) + ' → ' + rp(x[5]) + '</div></div>' + lencana('+' + tampilNilai(x[7], 'p'), 'masalah') + '</div>').join('<hr class="pisah">') : kos('Belum ada kenaikan harga', 'laporan'), '<button class="tautan" data-a="keHarga">Lihat semua</button>') + kt('Aktivitas terbaru', aktivitas(), saya().peran === 'pemilik' ? '<button class="tautan" data-a="keLog">Log lengkap</button>' : '') + '</div>', 'lebar');
};
/** Laptop: batang tegak yang dapat diklik. HP: batang mendatar. */
function nilaiKat(kat) {
  const l = Object.keys(V().set.kat).filter(c => V().brg.some(b => b.c === c)).map(c => [c, Math.max(0, kat[c] || 0), !kat[c] && V().brg.some(b => b.c === c && tanpaHarga(b)) ? 'Harga belum diisi' : '']).sort((a, b) => b[1] - a[1]), mx = Math.max(1, ...l.map(x => x[1]));
  return '<div class="kartu"><div><h3>Nilai per kategori</h3><span class="redup">Klik batang untuk melihat barangnya</span></div><div class="batang">' + l.map(x => '<button data-a="lihatKat" data-x="' + x[0] + '" title="' + e(katNama(x[0])) + ': ' + rp(x[1]) + '"><span>' + (x[2] || jt(x[1])) + '</span><i style="height:' + Math.max(3, x[1] / mx * 150) + 'px"></i><b>' + x[0] + '</b></button>').join('') + '</div>' + mendatar(l.map(x => [katNama(x[0]), x[1], x[2] && '<span class="redup">' + x[2] + '</span>'])) + '</div>';
}
AKSI.lihatKat = c => { if (c === 'HP') return AKSI.menu('olahan'); S.ui.fs = { c: c, r: '', s: '' }; S.ui.cari = ''; ke('stok', null, 1); };
AKSI.keCocok = () => { S.ui.tabT = 'cocok'; S.ui.fc = 'selisih'; ke('tagihan', null, 1); }; AKSI.keAju = () => { S.ui.tabT = saya().peran === 'pemilik' ? 'bayar' : 'aju'; ke('tagihan', null, 1); }; AKSI.keHarga = () => { S.ui.tabL = 'harga'; ke('laporan', null, 1); }; AKSI.keLog = () => { S.ui.tabS = 'log'; ke('pengaturan', null, 1); };
const NAKSI = { 'barang.belanja': 'Mendaftarkan barang belanja', 'logo.simpan': 'Mengubah logo', 'pendapatan.simpan': 'Mengisi pendapatan harian', 'awal.simpan': 'Mengisi stok awal', 'permintaan.kembali': 'Mengembalikan atau membatalkan barang keluar', 'belanja.massal': 'Mengajukan belanja sekaligus', 'permintaan.dadakan': 'Mencatat pengambilan dadakan', 'pengajuan.kirim': 'Menandai pengajuan dikirim ke owner', 'permintaan.buat': 'Mengajukan permintaan', 'permintaan.batal': 'Membatalkan permintaan', 'permintaan.setujui': 'Menyetujui permintaan', 'permintaan.tolak': 'Menolak permintaan', 'permintaan.serahkan': 'Menyerahkan barang', 'permintaan.lepas': 'Melepas pesanan', 'belanja.minta': 'Meminta belanja', 'belanja.batal': 'Membatalkan belanja', 'belanja.catat': 'Mencatat hasil belanja', 'nota.buat': 'Membuat nota', 'nota.masuk': 'Mencatat barang masuk', 'nota.timbang': 'Menimbang barang', 'nota.perbaiki': 'Memperbaiki nota', 'nota.cocok': 'Menandai nota cocok', 'nota.selisih': 'Menandai nota selisih', 'uang.serah': 'Menyerahkan uang belanja', 'uang.terima': 'Menerima uang belanja', 'uang.biaya': 'Menambah biaya belanja', 'uang.hapusBiaya': 'Menghapus biaya', 'uang.lapor': 'Melaporkan sisa uang', 'uang.tutup': 'Menutup uang belanja', 'vendor.simpan': 'Menyimpan vendor', 'vendor.verifikasi': 'Memverifikasi rekening', 'pengajuan.buat': 'Membuat pengajuan', 'pengajuan.kembalikan': 'Mengembalikan pengajuan', 'pengajuan.alihkan': 'Mengalihkan pengajuan', 'pengajuan.bayar': 'Mencatat pembayaran', 'barang.simpan': 'Menyimpan master barang', 'data.perbaiki': 'Melengkapi data awal', 'resep.simpan': 'Menyimpan resep', 'kedaluwarsa.selesai': 'Menandai kedaluwarsa selesai', 'opname.kirim': 'Mengirim opname', 'opname.putus': 'Memutuskan opname', 'produksi.bahan': 'Mengirim bahan batch', 'produksi.hasil': 'Mengirim hasil batch', 'produksi.konfirmasi': 'Mengonfirmasi batch', 'produksi.tolak': 'Menolak batch', 'waste.catat': 'Mencatat waste', 'waste.setujui': 'Menyetujui waste', 'waste.tolak': 'Menolak waste', 'closing.tutup': 'Menutup periode', 'closing.buka': 'Membuka ulang periode', 'closing.tahunBaru': 'Membuat tahun baru', 'atur.simpan': 'Mengubah pengaturan', 'pengguna.simpan': 'Menyimpan pengguna', 'pengguna.resetPin': 'Mengatur ulang PIN', 'pin.ganti': 'Mengganti PIN', 'masuk.terkunci': 'Akun terkunci karena salah PIN' };
const namaAksi = x => NAKSI[x] || x;
function aktivitas() { const r = ambil('log', { dari: geser(hari(), -7) }); return !r ? '<span class="redup">Memuat…</span>' : r.log.slice(0, 5).map(x => '<div class="baris"><div><b>' + e(x[1]) + '</b><div class="kecil redup">' + e(namaAksi(x[2])) + ' ' + e(x[3]) + '</div></div><span class="kecil redup utuh">' + tgl(x[0]).slice(0, -5) + ', ' + x[0].slice(11) + '</span></div>').join('<hr class="pisah">') || '<span class="redup">Belum ada aktivitas.</span>'; }

/* ============================================================
 * CLOSING
 * ============================================================ */
HAL.closing = () => {
  const r = ambil('closing.lihat'); if (!r) return isi(kepala('Closing') + muatLap, 'lebar');
  const c = r.closing, ok = c.l.filter(x => !x.c).length, KE = { kurang: 'ke', stok: 'menu', produksi: 'menu', persetujuan: 'menu', waste: 'menu', tagihan: 'keCocok', uang: 'keUang' }, ow = saya().peran === 'pemilik';
  if (r.arsip && !S.arsipJalan) { S.arsipJalan = 1; api('closing.arsip').then(x => { S.arsipJalan = 0; if (x.ok) { S.versi = null; sinkron(); } }, () => { S.arsipJalan = 0; }); }
  const baris = x => '<div class="cl"><span style="color:var(--' + (x.c ? 'bahaya' : 'utama') + ')">' + ik(x.c ? 'salah' : 'beres') + '</span><div style="flex:1"><b>' + e(x.n) + '</b>' + (x.c ? '<div class="kecil redup">' + e(x.r) + '</div>' : '') + '</div>' + (x.c ? lencana(x.c + ' masalah', 'masalah') + (x.ke ? '<button class="tautan" data-a="' + KE[x.ke] + '" data-x="' + x.ke + '">Perbaiki</button>' : '') : lencana('Selesai', 'baik')) + '</div>';
  const arsip = x => x.s !== 'TUTUP' ? '-' : x.pdf ? '<button class="tautan" data-a="unduhA" data-x="' + x.p + '" data-p="pdf">PDF</button> <button class="tautan" data-a="unduhA" data-x="' + x.p + '" data-p="xlsx">Excel</button>' : '<span class="redup">Sedang dibuat…</span>';
  return isi(kepala('Closing', '', namaP(c.p) + ' · ' + tgl(c.dari) + ' - ' + tgl(c.sampai)) + (r.tahunSiap ? '<div class="info baik">' + ik('beres') + '<div style="flex:1">Seluruh 12 periode tahun ' + (r.tahunSiap - 1) + ' sudah ditutup dan batch produksinya selesai.</div>' + (ow ? tombol('Buat tahun ' + r.tahunSiap, 'tahunBaru', r.tahunSiap, 'pas') : '') + '</div>' : '') +
    '<div class="kartu rapatb"><div class="baris"><h2>Persiapan closing</h2><span class="redup">' + ok + ' dari ' + c.l.length + ' pemeriksaan selesai</span></div>' + c.l.map(baris).join('') + '<div class="baris"><span class="redup">' + (!c.siap ? c.l.length - ok + ' pemeriksaan belum lulus' : c.waktunya ? 'Semua pemeriksaan lulus.' : 'Semua lulus. Dapat ditutup mulai ' + tgl(c.sampai) + '.') + '</span>' + tombol(ik('kunci') + 'Tutup periode', 'tutupPeriode', c.p, 'utama pas', !c.siap || !c.waktunya) + '</div></div>' +
    hitungAkhir(r) + '<h3>Riwayat closing</h3>' + (r.riwayat.length ? tabel(['Periode', 'Status', 'Ditutup', 'Oleh', '>Total aset akhir', 'Arsip', '>Tindakan'], r.riwayat.map(x => ({ c: ['<b>' + e(x.n) + '</b>', lSt(x.s), e(x.w), e(x.o), rp(x.z), arsip(x), x.p === r.terakhir && ow ? '<button class="tombol pas" data-a="bukaP" data-x="' + x.p + '">Buka ulang</button>' : '-'] }))) : kosong('kunci', 'Belum ada periode yang ditutup.')), 'lebar');
};
/** Stok akhir menjadi stok awal periode berikutnya. Barang yang belum diopname memakai stok buku. */
function hitungAkhir(r) {
  const c = r.closing, n = r.belum.length, lewat = hari() > c.sampai;
  return '<div class="kartu rapatb"><h2>Stok awal ' + namaP(geserP(c.p, 1)) + '</h2><p class="redup">Saat periode ditutup, stok akhir ' + namaP(c.p) + ' otomatis menjadi stok awal ' + namaP(geserP(c.p, 1)) + '. Hasil opname yang sudah disetujui ikut terbawa.</p>' +
    (n ? info('tunggu', 'awas', '<b>' + n + ' barang belum diopname pada periode ini</b>' + (lewat ? 'Periode sudah lewat, jadi barang ini memakai stok buku. Opname hari ini masuk ke periode berjalan.' : 'Bila tidak dihitung sampai ' + tgl(c.sampai) + ', barang ini memakai stok buku.')) : info('baik', 'beres', 'Semua barang yang ada stoknya sudah diopname.')) +
    '<div class="aksi">' + tombol('Lihat stok awal', 'ke', 'awal') + (n && !lewat ? tombol(ik('opname') + 'Hitung ' + n + ' barang', 'hitungSisa', null, 'utama') : '') + '</div></div>';
}
AKSI.hitungSisa = () => { const r = ambil('closing.lihat'), k = r ? r.belum.filter(x => brg(x).n && bisaHitung(brg(x))) : []; if (!k.length) return roti('Barang yang tersisa masih menunggu persetujuan opname.', 1); S.ui.hitung = { j: 'Opname akhir periode', k: k }; ke('hitung'); };
AKSI.keUang = () => { if (saya().peran !== 'pemilik') return roti('Uang belanja ditutup oleh Finance atau Pemilik.', 1); S.ui.tabT = 'uang'; ke('tagihan', null, 1); };
AKSI.tutupPeriode = p => tanya('Tutup periode ' + namaP(p) + '?', 'Setelah ditutup, semua transaksi ' + tgl(awalP(p)) + ' - ' + tgl(akhirP(p)) + ' dikunci. Stok akhirnya menjadi stok awal ' + namaP(geserP(p, 1)) + '. Arsip PDF dan Excel dibuat otomatis.', 'Ya, tutup periode', b => simpan('closing.tutup', { p: p }, b, 'Periode ' + namaP(p) + ' ditutup'));
AKSI.bukaP = p => tanyaAlasan('Buka ulang periode', (a, t) => simpan('closing.buka', { p: p, alasan: a }, t, 'Periode ' + namaP(p) + ' dibuka ulang'), 'Contoh: perbaikan harga nota supplier yang terlambat masuk.', 10);
AKSI.unduhA = (p, t) => { roti('Menyiapkan arsip…'); api('closing.unduh', { p: p, jenis: t.dataset.p }).then(r => r.ok ? unduh(r.nama, r.isi) : roti(r.pesan, 1), () => roti('Arsip belum dapat diunduh.', 1)); };
AKSI.tahunBaru = th => tanya('Buat tahun ' + th + '?', 'File baru dibuat berisi master barang dan saldo akhir. File tahun ' + (th - 1) + ' tetap tersimpan sebagai arsip, dan aplikasi langsung memakai file baru.', 'Buat tahun ' + th, b => simpan('closing.tahunBaru', { tahun: +th }, b, 'Tahun ' + th + ' sudah aktif'));

/* ============================================================
 * STOK AWAL: diisi sekali saat mulai, lalu terbawa otomatis dari closing
 * ============================================================ */
JUDUL.awal = () => ['Stok awal'];
const drafAwal = () => S.draf.awal || (S.draf.awal = {});
/** Isian kini: draf di perangkat didahulukan, lalu data server. */
const awalKini = (r, k) => drafAwal()[k] || { j: (r.stok[k] || [0])[0], h: r.stok[k] ? r.stok[k][1] : null };
const ubahAwal = r => Object.keys(drafAwal()).filter(k => { const d = drafAwal()[k], s = r.stok[k] || [0, null]; return brg(k).n && (d.j !== s[0] || (d.j > 0 && d.h !== s[1])); });
const totalAwal = r => jml([...new Set(Object.keys(r.stok).concat(Object.keys(drafAwal())))], k => { const x = awalKini(r, k); return (x.j || 0) * (x.h || 0); });
const kpiAwal = r => { const l = V().brg.map(b => awalKini(r, b.k)).filter(x => x.j > 0); return kpi([{ l: 'Total nilai stok awal', v: rp(totalAwal(r)), u: 1 }, { l: 'Barang ada stok', v: nf(l.length) }, { l: 'Belum ada harga', v: nf(l.filter(x => x.h === null).length), w: l.some(x => x.h === null) ? 'bahaya' : '' }]); };
HAL.awal = () => {
  const r = ambil('awal.lihat'); if (!r) return isi(muatLap, 'lebar'); const f = S.ui.faw || (S.ui.faw = { c: '' });
  const ket = r.boleh ? info('', 'awas', 'Diisi sekali per ' + tgl(r.tgl) + ', sebelum tim mulai mencatat. Dapat diperbaiki sampai closing pertama. Sesudah itu stok awal terisi otomatis dari stok akhir setiap closing.') : r.dari ? info('baik', 'beres', 'Stok awal ' + namaP(geserP(r.dari, 1)) + ' diambil otomatis dari stok akhir closing ' + namaP(r.dari) + ', termasuk hasil opname. Bila fisiknya berbeda, koreksi lewat menu Opname.') : info('', 'kunci', 'Stok awal tahun ini diambil dari closing Desember tahun lalu.');
  return isi(ket + tempatPesan + '<div id="kpiAwal">' + kpiAwal(r) + '</div><div class="saring">' + cariDi('cariAwal', 'Cari nama atau kode...') + pilihIn('faw', 'c', f.c, [['', 'Semua kategori'], ['!', 'Belum ada harga'], ['*', 'Yang diubah']].filter(x => r.boleh || x[0] !== '*').concat(Object.keys(V().set.kat).map(k => [k, katNama(k)]))) + (r.boleh ? tombol(ik('daftar') + 'Tempel daftar', 'tempelAwal', null, 'pas') : '') + '</div><div id="daftar">' + daftarAwal(r) + '</div>', 'lebar');
};
function daftarAwal(r) {
  const c = S.ui.faw.c, q = (S.ui.cari || '').trim().toLowerCase(), ub = c === '*' ? ubahAwal(r) : [], maks = S.ui.awN || 50;
  const l = V().brg.filter(b => { if (!cocok(b, q)) return false; const x = awalKini(r, b.k); return (r.boleh ? !b.x || x.j > 0 : x.j > 0) && (!c || (c === '!' ? x.j > 0 && x.h === null : c === '*' ? ub.indexOf(b.k) >= 0 : b.c === c)); });
  if (!l.length) return kosong('nihil', 'Tidak ada barang yang sesuai.');
  const nilai = x => x.j > 0 && x.h === null ? '<span class="merahT">Belum ada harga</span>' : rp((x.j || 0) * (x.h || 0)), nama = b => '<b>' + e(b.n) + '</b><small>' + e(b.k) + (b.r ? ' · ' + e(b.r) : '') + '</small>';
  return tabel(r.boleh ? ['Barang', 'Stok awal', 'Harga per satuan', '>Nilai'] : ['Barang', '>Stok awal', '>Harga per satuan', '>Nilai'].concat(r.dari ? ['Dasar'] : []), l.slice(0, maks).map(b => { const x = awalKini(r, b.k); return { c: r.boleh ? [nama(b), angkaIn('awJ', b.k, x.j, b.s, { k: 'angkah', l: 'Stok awal ' + b.n }), uangIn('awH', b.k, x.h, 'angkah', 'Harga ' + b.n), '<span data-aw="' + e(b.k) + '">' + nilai(x) + '</span>'] : [nama(b), nf(x.j) + ' ' + e(b.s), x.h === null ? '-' : rp(x.h), nilai(x)].concat(r.dari ? [r.stok[b.k][2] ? lencana('Opname ' + tgl(r.stok[b.k][2]), 'baik') : lencana('Stok buku')] : []) }; })) + (l.length > maks ? tombol('Tampilkan ' + Math.min(50, l.length - maks) + ' barang lagi (' + (l.length - maks) + ' tersisa)', 'awLagi') : '');
}
const segarAwal = () => { const r = ambil('awal.lihat'); if (r) el('daftar').innerHTML = daftarAwal(r); };
AKSI.awLagi = () => { S.ui.awN = (S.ui.awN || 50) + 50; segarAwal(); }; INPUT.faw = v => { S.ui.faw.c = v; S.ui.awN = 50; segarAwal(); }; INPUT.cariAwal = v => { S.ui.cari = v; S.ui.awN = 50; segarAwal(); tandaCari(v); };
function setAwal(k, f, v) {
  const r = ambil('awal.lihat'); if (!r) return; const x = Object.assign({}, awalKini(r, k)); x[f] = v; drafAwal()[k] = x; simpanDraf();
  const s = el('layar').querySelector('[data-aw="' + CSS.escape(k) + '"]'); if (s) s.innerHTML = x.j > 0 && x.h === null ? '<span class="merahT">Belum ada harga</span>' : rp((x.j || 0) * (x.h || 0));
  el('kpiAwal').innerHTML = kpiAwal(r); bingkai();
}
INPUT.awJ = (v, k) => setAwal(k, 'j', v.trim() ? num(v) : 0); INPUT.awH = (v, k) => setAwal(k, 'h', digit(v));
/** Harga tempelan: "Rp 25.000", "25,000", "25000" dan "25.000,00" dibaca sama. */
const hargaTempel = s => { s = String(s).replace(/[^\d.,-]/g, ''); if (/^\d{1,3}([.,]\d{3})+$/.test(s)) return Number(s.replace(/[.,]/g, '')); if (/^\d{1,3}(,\d{3})+\.\d+$/.test(s)) s = s.replace(/,/g, ''); return num(s); };
function bacaTempel(t) {
  const nm = {}, kd = {}, o = { i: {}, salah: [] }; V().brg.forEach(b => { kd[b.k.toUpperCase()] = b; const n = b.n.trim().toLowerCase(); nm[n] = nm[n] ? 2 : b; });
  t.split(/\r?\n/).forEach(l => {
    if (!l.trim()) return; const s = (l.indexOf('\t') >= 0 ? l.split('\t') : l.split(';')).map(x => x.trim()); let b = null, i = s.findIndex(x => b = kd[x.toUpperCase()]);
    if (i < 0) i = s.findIndex(x => { const y = nm[x.toLowerCase()]; b = y === 2 ? null : y; return b; }); if (!b) { if (/\d/.test(l)) o.salah.push(l.trim()); return; }
    const a = s.filter((x, j) => j !== i && /^(rp\.?\s*)?[\d.,]+$/i.test(x)), j = a.length ? num(a[0]) : null, h = a.length > 1 ? hargaTempel(a[1]) : null; if (j === null || (a.length > 1 && h === null) || o.i[b.k]) return o.salah.push(l.trim()); o.i[b.k] = { j: j, h: h };
  });
  return o;
}
AKSI.tempelAwal = () => dialog('Tempel daftar stok awal', '<p class="redup">Satu barang per baris dengan urutan <b>kode, jumlah, harga</b>. Daftar dari Excel atau Sheet bisa langsung ditempel. Kalau pakai ketikan, pisahkan dengan titik koma.</p><div class="masuk"><textarea id="fTempel" rows="8" aria-label="Daftar stok awal" placeholder="BM-001;12,5;25000&#10;BM-002;4;6500"></textarea></div><p class="kecil redup">Harga boleh dikosongkan, harga yang sudah ada tetap dipakai. Barang yang tidak ada di daftar tidak berubah.</p>' + tempatPesan + aksi(tombol('Batal', 'tutupDialog'), tombol('Periksa daftar', 'tempelOk', null, 'utama')));
AKSI.tempelOk = () => {
  const r = ambil('awal.lihat'), o = bacaTempel(el('fTempel').value), k = Object.keys(o.i); if (!r) return; if (!k.length) return pesanD('Tidak ada barang yang dikenali. Pastikan kode barang ikut ditempel.');
  k.forEach(x => { drafAwal()[x] = { j: o.i[x].j, h: o.i[x].h === null ? awalKini(r, x).h : o.i[x].h }; }); simpanDraf(); S.ui.faw = { c: ubahAwal(r).length ? '*' : '' }; S.ui.cari = ''; S.ui.awN = 50; tutupDialog(); gambar();
  if (o.salah.length) dialog(o.salah.length + ' baris belum terbaca', '<p class="redup">' + k.length + ' barang sudah masuk. Baris berikut perlu diisi sendiri karena kodenya tidak ditemukan, ganda, atau angkanya tidak jelas.</p><div class="kotak">' + o.salah.slice(0, 30).map(x => e(x.slice(0, 90))).join('<br>') + (o.salah.length > 30 ? '<br>dan ' + (o.salah.length - 30) + ' baris lain' : '') + '</div>' + tombol('Mengerti', 'tutupDialog', null, 'utama')); else roti(k.length + ' barang terbaca. Periksa lalu simpan.');
};
BAWAH.awal = () => { const r = ambil('awal.lihat'); if (!r || !r.boleh) return ''; const u = ubahAwal(r); return u.length ? aksi(tombol('Batalkan', 'awBatal'), tombol('Simpan ' + u.length + ' barang', 'awSimpan', null, 'utama', u.some(k => drafAwal()[k].j === null))) : ''; };
AKSI.awBatal = () => tanya('Batalkan perubahan?', 'Isian stok awal yang belum disimpan akan dihapus dari perangkat ini.', 'Hapus isian', () => { delete S.draf.awal; simpanDraf(); gambar(); }, 'Kembali', 1);
AKSI.awSimpan = () => { const r = ambil('awal.lihat'), u = ubahAwal(r), t = totalAwal(r), th = u.filter(k => drafAwal()[k].j > 0 && drafAwal()[k].h === null).length; tanya('Simpan stok awal?', u.length + ' barang berubah. Total nilai stok awal per ' + tgl(r.tgl) + ' menjadi <b>' + rp(t) + '</b>.' + (th ? ' ' + th + ' barang belum ada harganya dan perlu dilengkapi sebelum closing.' : ''), 'Simpan stok awal', b => simpan('awal.simpan', { item: u.map(k => ({ k: k, j: drafAwal()[k].j, h: drafAwal()[k].h })) }, b, () => { u.forEach(k => { const x = drafAwal()[k]; if (x.j > 0) r.stok[k] = [x.j, x.h, '']; else delete r.stok[k]; }); delete S.draf.awal; simpanDraf(); S.ui.faw = null; gambar(); roti('Stok awal tersimpan'); })); };

/* ============================================================
 * MELENGKAPI DATA AWAL DARI SHEET V3
 * ============================================================ */
JUDUL.kurang = () => ['Lengkapi data awal'];
const fkIsi = () => Object.keys(S.ui.fk || {}).map(id => Object.assign({ id: id }, S.ui.fk[id])).filter(x => x.h !== undefined || x.b);
HAL.kurang = () => {
  const r = ambil('data.kurang'); if (!r) return isi(muatLap); const k = r.kurang, f = S.ui.fk || (S.ui.fk = {}), t = S.ui.tabK || (k.harga.length ? 'harga' : 'bukti'), l = k[t], pita = (h, tb, c) => '<div class="info tunggu">' + ik('awas') + '<div style="flex:1">' + h + '</div>' + tombol(tb, 'fkMassal', c, 'pas') + '</div>';
  if (!k.harga.length && !k.bukti.length && !k.nol.length && !k.draf.length) return isi(kosong('beres', 'Semua data awal sudah lengkap.', tombol('Kembali', 'mundur', null, 'pas')));
  return isi((k.nol.length ? pita(k.nol.length + ' baris transaksi berjumlah nol. Baris ini tidak memengaruhi stok dan aman dikosongkan.', 'Kosongkan', 'nol') : '') + (k.draf.length ? pita('Draf produksi dari Sheet v3 belum lengkap: ' + k.draf.map(x => e(x.id + ' ' + x.n)).join(', ') + '. Hapus lalu buat ulang di aplikasi.', 'Hapus draf', 'draf') : '') + garisTab('tabK', t, [['harga', 'Tanpa harga', k.harga.length], ['bukti', 'Tanpa nomor bukti', k.bukti.length]]) + (t === 'bukti' && l.some(x => x.s === 'AWAL') ? pita('Nomor bukti saldo awal dapat diisi otomatis dengan pola yang sudah dipakai di Sheet, misalnya AWL/003/DES/2026.', 'Isi otomatis', 'bukti') : '') + tempatPesan + (l.length ? tabel(['Kode', 'Barang', 'Tanggal', '>Jumlah', t === 'harga' ? 'Harga per satuan' : 'Nomor bukti'], l.slice(0, 300).map(x => ({ c: ['<b>' + e(x.k) + '</b>', '<b>' + e(brg(x.k).n) + '</b>', tgl(x.t), nf(x.j) + ' ' + e(brg(x.k).s), t === 'harga' ? uangIn('fkH', x.id, (f[x.id] || {}).h, 'angkah', 'Harga ' + brg(x.k).n) : teksIn('fkB', x.id, (f[x.id] || {}).b, 'Nomor bukti')] }))) : kosong('beres', 'Bagian ini sudah lengkap.')), 'lebar');
};
AKSI.tabK = x => { S.ui.tabK = x; gambar(); };
const fkSet = (id, k, v) => { const f = S.ui.fk; f[id] = Object.assign({}, f[id]); if (v === null || v === '') delete f[id][k]; else f[id][k] = v; bingkai(); };
INPUT.fkH = (v, id) => fkSet(id, 'h', digit(v)); INPUT.fkB = (v, id) => fkSet(id, 'b', v.trim());
BAWAH.kurang = () => { const n = fkIsi().length; return n ? tombol('Simpan ' + n + ' baris', 'fkSimpan', null, 'utama') : ''; };
AKSI.fkSimpan = (x, t) => simpan('data.perbaiki', { item: fkIsi() }, t, () => { S.ui.fk = {}; gambar(); roti('Data tersimpan dan nilai dihitung ulang'); }); AKSI.fkMassal = (c, t) => simpan('data.perbaiki', { cara: c }, t, 'Data diperbarui');

/* ============================================================
 * PENGATURAN
 * ============================================================ */
HAL.pengaturan = () => { const t = S.ui.tabS || 'orang'; return isi(kepala('Pengaturan', t === 'orang' ? tombol(ik('tambah') + 'Tambah pengguna', 'formUser', '', 'utama pas') : '') + garisTab('tabS', t, [['orang', 'Pengguna'], ['batas', 'Batas dan jadwal'], ['notif', 'Notifikasi'], ['tampil', 'Tampilan'], ['log', 'Log aktivitas']]) + { orang: tOrang, batas: tBatas, notif: tNotif, tampil: tTampil, log: tLog }[t](), 'lebar'); };
AKSI.tabS = x => { S.ui.tabS = x; S.ui.fat = null; S.ui.cari = ''; gambar(); };
const stOrang = p => !p.a ? lencana('Nonaktif') : p.l ? lencana('Terkunci', 'masalah') : p.w ? lencana('PIN awal', 'tunggu') : lencana('Aktif', 'baik');
const tOrang = () => tabel(['Nama', 'Username', 'Peran', 'Divisi', 'Status'], V().org.map(p => ({ a: 'formUser', x: p.id, c: ['<b>' + e(p.n) + '</b>', e(p.u), PERAN[p.p], e(p.d || '-'), stOrang(p)] })));
const fAt = () => S.ui.fat || (S.ui.fat = Object.assign({}, V().atur));
function tBatas() {
  const f = fAt(), b = (l, h, s) => '<div>' + bidang(l, h) + '<span class="kecil redup">' + s + '</span></div>';
  return '<div class="kartu form"><div class="kisi2">' + b('Batas persetujuan waste oleh admin', uangIn('atR', 'BATAS_WASTE_ADMIN', f.BATAS_WASTE_ADMIN), 'Di atas nilai ini disetujui Pemilik. Kosong: semua ke Pemilik.') + b('Toleransi selisih timbang', angkaIn('atN', 'TOLERANSI_TIMBANG', f.TOLERANSI_TIMBANG === '' ? null : f.TOLERANSI_TIMBANG, '%'), 'Selisih di atas batas wajib alasan. Kosong: setiap selisih.') + b('Batas uang belanja harian', uangIn('atR', 'BATAS_UANG_BELANJA', f.BATAS_UANG_BELANJA), 'Penyerahan di atas batas menampilkan peringatan.') + b('Pembayaran pengajuan', pilihIn('at', 'CARA_BAYAR', f.CARA_BAYAR || 'MANUAL', [['MANUAL', 'Manual lewat admin'], ['WEBAPP', 'Lewat webapp']]), 'Manual: admin mengirim PDF ke Owner lalu mencatat pembayarannya.') + b('Biaya produksi di laporan harian', pilihIn('at', 'BIAYA_PRODUKSI', f.BIAYA_PRODUKSI || 'BAHAN', [['BAHAN', 'Saat bahan dipakai'], ['HASIL', 'Saat hasil diambil divisi']]), 'Supaya biaya tidak terhitung dua kali, hanya salah satu yang masuk persentase.') + b('Batas nominal pembayaran Owner', uangIn('atR', 'BATAS_OWNER', f.BATAS_OWNER), 'Hanya untuk pembayaran lewat webapp. Pengajuan sama atau di atas batas dikirim ke Owner. Kosong: semua ke Owner.') + b('Batas jam permintaan belanja', teksIn('at', 'BATAS_JAM_BELANJA', f.BATAS_JAM_BELANJA, '07.00'), 'Waktu Jakarta. Setelah jam ini, belanja masuk besok.') + '</div>' + tempatPesan + aksi(tombol('Simpan pengaturan', 'simpanAtur', 'BATAS_WASTE_ADMIN,TOLERANSI_TIMBANG,BATAS_UANG_BELANJA,CARA_BAYAR,BIAYA_PRODUKSI,BATAS_OWNER,BATAS_JAM_BELANJA', 'utama')) + '</div>' +
    '<div class="kartu form"><div><h3>Pengganti pemilik</h3><p class="redup">Admin yang dipilih dapat menyetujui opname dan menutup periode pada tanggal berikut. Semuanya ditandai di log aktivitas.</p></div><div class="kisi3">' + bidang('Admin pengganti', pilihIn('at', 'DELEGASI_ID', f.DELEGASI_ID, [['', 'Tidak ada']].concat(V().org.filter(p => p.p === 'admin' && p.a).map(p => [p.id, p.n])))) + '<div class="bidang"><span>Mulai</span>' + tglSel('atT', 'DELEGASI_MULAI', f.DELEGASI_MULAI) + '</div><div class="bidang"><span>Sampai</span>' + tglSel('atT', 'DELEGASI_SAMPAI', f.DELEGASI_SAMPAI) + '</div></div>' + aksi(tombol('Simpan pengganti', 'simpanAtur', 'DELEGASI_ID,DELEGASI_MULAI,DELEGASI_SAMPAI', 'utama')) + '</div>';
}
const tNotif = () => { const f = fAt(); return '<div class="kartu form"><div><h3>Email stok menipis</h3><p class="redup">Dikirim sekali sehari, hanya bila ada barang di bawah batas minimum.</p></div>' + bidang('Alamat penerima', teksIn('at', 'EMAIL_STOK_MENIPIS', f.EMAIL_STOK_MENIPIS, 'Pisahkan dengan koma')) + bidang('Waktu pengiriman', teksIn('at', 'JAM_EMAIL', f.JAM_EMAIL, '06.30')) + '<span class="kecil redup">Google mengirim di sekitar jam ini dan bisa bergeser beberapa menit.</span><hr class="pisah"><div><h3>Email pengajuan pembayaran</h3><p class="redup">Dikirim saat gudang membuat pengajuan baru.</p></div>' + bidang('Email Finance', teksIn('at', 'EMAIL_FINANCE', f.EMAIL_FINANCE, 'finance@contoh.id')) + bidang('Email Pemilik', teksIn('at', 'EMAIL_PEMILIK', f.EMAIL_PEMILIK, 'Kosong: email pemilik script')) + tempatPesan + aksi(tombol('Simpan notifikasi', 'simpanAtur', 'EMAIL_STOK_MENIPIS,JAM_EMAIL,EMAIL_FINANCE,EMAIL_PEMILIK', 'utama')) + '</div>'; };
function tTampil() {
  const b = S.ui.logoBaru, ada = LOGO().d, d = b || ada;
  return '<div class="kartu form"><div><h3>Logo usaha</h3><p class="redup">Tampil di halaman masuk dan di atas menu, untuk semua pengguna. Paling baik memakai PNG berlatar transparan.</p></div>' +
    '<div class="kisi2">' + [['#17573f', '#fff', 'Di halaman masuk'], ['var(--kartu)', 'var(--teks)', 'Di atas menu']].map(x => '<div><div style="background:' + x[0] + ';color:' + x[1] + ';border:1px solid var(--garis2);border-radius:12px;padding:20px;display:flex;align-items:center;gap:12px;font-weight:700;min-height:92px">' + (d ? '<img alt="Logo" src="' + d + '" style="height:48px;max-width:144px;object-fit:contain;border-radius:8px">' : ik('gudang')) + 'Gudang Kebon Djati</div><span class="kecil redup">' + x[2] + '</span></div>').join('') + '</div>' +
    '<label class="unggah' + (b ? ' ada' : '') + '">' + ik('kamera') + '<b>' + (d ? 'Pilih logo lain' : 'Pilih logo') + '</b><input type="file" accept="image/png,image/jpeg,image/webp" data-i="logoPilih"></label>' + tempatPesan +
    aksi((ada && !b ? tombol('Hapus logo', 'logoHapus') : '') + tombol('Simpan logo', 'logoSimpan', null, 'utama', !b)) + '</div>';
}
/** Logo dikecilkan di perangkat, transparansinya dipertahankan. */
INPUT.logoPilih = (v, k, t) => {
  const x = t.files[0]; if (!x) return; const u = URL.createObjectURL(x), g = new Image();
  g.onload = () => {
    URL.revokeObjectURL(u); let d = '';
    for (const m of [288, 216, 144, 96]) { const s = Math.min(1, m * 1.5 / g.width, m / g.height), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(g.width * s)); c.height = Math.max(1, Math.round(g.height * s)); const q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(g, 0, 0, c.width, c.height); d = c.toDataURL('image/png'); if (d.length <= 80000) break; }
    if (d.length > 80000) return roti('Logo terlalu rumit. Pilih gambar yang lebih sederhana.', 1);
    S.ui.logoBaru = d; gambar();
  };
  g.onerror = () => { URL.revokeObjectURL(u); roti('Gambar tidak dapat dibuka. Pilih PNG atau JPG.', 1); }; g.src = u;
};
const kirimLogo = (d, t, p) => simpan('logo.simpan', { foto: d }, t, r => { logoMemo = { v: r.logo || '', d: d }; LS.tulis('logo', logoMemo); S.ui.logoBaru = null; gambar(); roti(p); });
AKSI.logoSimpan = (x, t) => kirimLogo(S.ui.logoBaru, t, 'Logo tersimpan');
AKSI.logoHapus = () => tanya('Hapus logo?', 'Halaman masuk dan menu kembali memakai ikon gudang.', 'Hapus', t => kirimLogo('', t, 'Logo dihapus'));
const atKosong = n => n === null ? '' : n;
INPUT.at = (v, k) => { fAt()[k] = v; }; INPUT.atR = (v, k) => { fAt()[k] = atKosong(digit(v)); }; INPUT.atN = (v, k) => { fAt()[k] = atKosong(num(v)); }; INPUT.atT = (v, k) => { fAt()[k] = v; gambar(); };
AKSI.simpanAtur = (k, t) => { const f = fAt(), n = {}; k.split(',').forEach(x => { n[x] = f[x]; }); simpan('atur.simpan', { nilai: n }, t, () => { S.ui.fat = null; gambar(); roti('Pengaturan tersimpan'); }); };
/** Isi log ditulis dengan nama kolom yang dikenal, tanpa kode internal. */
const NLOG = { k: 'Barang', kode: 'Barang', j: 'Jumlah', jumlah: 'Jumlah', total: 'Total', penjual: 'Penjual', nomor: 'Nomor', cara: 'Cara bayar', tanggal: 'Tanggal', catatan: 'Catatan', alasan: 'Alasan', penyebab: 'Penyebab', nama: 'Nama', username: 'Username', peran: 'Peran', divisi: 'Divisi', status: 'Status', penerima: 'Penerima', sisa: 'Sisa', kembali: 'Dikembalikan', selisih: 'Selisih', target: 'Target', jumlahTarget: 'Jumlah target', proses: 'Proses', tahap: 'Tahap', rekening: 'Rekening', bank: 'Bank', pemilik: 'Pemilik rekening', tempo: 'Tempo', minimum: 'Minimum', satuan: 'Satuan', lokasi: 'Lokasi', nilai: 'Nilai', harga: 'Harga', bukti: 'Bukti', referensi: 'Referensi', perhatian: 'Perhatian', p: 'Periode', aktif: 'Aktif', jatuhTempo: 'Jatuh tempo' };
const rapiLog = s => { let o; try { o = JSON.parse(s); } catch (x) { return e(s.slice(0, 140)); } if (!o || typeof o !== 'object') return e(s); const org = id => (V().org.find(x => x.id === id) || { n: id }).n, isiL = (k, v) => /^(k|kode|target)$/.test(k) ? brg(v).n : k === 'penerima' ? org(v) : /^(total|sisa|kembali|selisih|nilai|harga)$/.test(k) && typeof v === 'number' ? rp(v) : typeof v === 'number' ? nf(v) : /^\d{4}-\d\d-\d\d$/.test(v) ? tgl(v) : v === true ? 'Ya' : v === false ? 'Tidak' : v; const datar = Object.assign({}, o, o.nilai && typeof o.nilai === 'object' ? o.nilai : {}), it = Array.isArray(o.item) ? o.item.length + ' barang' : ''; return Object.keys(datar).filter(k => (NLOG[k] || /^[A-Z_]+$/.test(k)) && datar[k] !== '' && datar[k] !== null && typeof datar[k] !== 'object').slice(0, 6).map(k => e(NLOG[k] || k.replace(/_/g, ' ').toLowerCase()) + ': ' + e(isiL(k, datar[k]))).concat(it || []).join('<br>'); };
function tLog() {
  const f = S.ui.fl || (S.ui.fl = { dari: geser(hari(), -7), sampai: hari(), u: '', h: 0 }), r = ambil('log', { dari: f.dari, sampai: f.sampai }), q = (S.ui.cari || '').toLowerCase(), n = 25; if (!r) return muatLap;
  const l = r.log.filter(x => (!f.u || x[1] === f.u) && (!q || (x[3] + ' ' + namaAksi(x[2])).toLowerCase().indexOf(q) >= 0)), h = l.slice(f.h * n, (f.h + 1) * n);
  return '<div class="saring">' + tglSel('flT', 'dari', f.dari) + tglSel('flT', 'sampai', f.sampai) + pilihIn('flU', '', f.u, [['', 'Semua pengguna']].concat([...new Set(r.log.map(x => x[1]))].map(x => [x, x]))) + cariDi('cariAnt', 'Cari kegiatan atau referensi...') + tombol(ik('unduh') + 'Ekspor Excel', 'uLog', null, 'pas') + '</div>' + (h.length ? tabel(['Waktu', 'Pengguna', 'Kegiatan', 'Referensi', 'Data sebelum', 'Data sesudah'], h.map(x => ({ c: ['<span class="utuh">' + tgl(x[0]) + ', ' + x[0].slice(11) + '</span>', '<b>' + e(x[1]) + '</b>', e(namaAksi(x[2])) + (/"perhatian"/.test(x[5]) ? ' ' + lencana('Perhatian', 'tunggu') : ''), e(x[3]), '<span class="kecil redup">' + rapiLog(x[4]) + '</span>', '<span class="kecil">' + rapiLog(x[5]) + '</span>'] }))) + '<div class="baris"><span class="redup">' + (f.h * n + 1) + '-' + (f.h * n + h.length) + ' dari ' + l.length + ' aktivitas</span><div class="cipb">' + tombol('Sebelumnya', 'flH', f.h - 1, 'pas', !f.h) + tombol('Berikutnya', 'flH', f.h + 1, 'pas', (f.h + 1) * n >= l.length) + '</div></div>' : kosong('riwayat', 'Tidak ada aktivitas yang sesuai.'));
}
INPUT.flT = (v, k) => { if (!v) return; S.ui.fl[k] = v; S.ui.fl.h = 0; gambar(); }; INPUT.flU = v => { S.ui.fl.u = v; S.ui.fl.h = 0; lepasFokus(); gambar(); }; AKSI.flH = n => { S.ui.fl.h = +n; gambar(); el('layar').scrollTop = 0; };
AKSI.uLog = () => { const f = S.ui.fl, r = ambil('log', { dari: f.dari, sampai: f.sampai }); if (r && r.log.length) excel('Log aktivitas ' + f.dari, [['Log', [['Waktu', 'Pengguna', 'Kegiatan', 'Referensi', 'Data sebelum', 'Data sesudah']].concat(r.log.map(x => [x[0], x[1], namaAksi(x[2]), x[3], x[4], x[5]]))]]); };
AKSI.formUser = id => {
  const p = V().org.find(x => x.id === id), f = S.ui.fu = p ? { id: p.id, nama: p.n, username: p.u, peran: p.p, divisi: p.d, aktif: !!p.a } : { nama: '', username: '', peran: 'divisi', divisi: 'Kitchen', aktif: true, pin: '' }, lain = p && p.id !== saya().id;
  dialog(p ? 'Ubah pengguna' : 'Tambah pengguna', bidang('Nama lengkap', teksIn('fu', 'nama', f.nama, 'Masukkan nama lengkap')) + bidang('Username', teksIn('fu', 'username', f.username, 'contoh: nama.divisi').replace('<input', '<input autocapitalize="none"')) + bidang('Peran', pilihIn('fu', 'peran', f.peran, Object.keys(PERAN).map(k => [k, PERAN[k]]))) + '<div id="fuDiv"' + (f.peran === 'divisi' ? '' : ' hidden') + '>' + bidang('Divisi', pilihIn('fu', 'divisi', f.divisi, [['', 'Pilih divisi']].concat(V().set.divisi.map(d => [d, d])))) + '</div>' + (p ? '' : bidang('PIN awal 6 angka', '<div class="masuk pin"><input inputmode="numeric" maxlength="6" autocomplete="off" data-i="fu" data-x="pin" placeholder="••••••"></div>') + '<span class="kecil redup">Wajib diganti saat masuk pertama. Kosongkan bila ingin dibuat otomatis.</span>') + (lain ? bidang('Status', pilihIn('fu', 'aktif', f.aktif ? '1' : '0', [['1', 'Aktif'], ['0', 'Nonaktif']])) : '') + '<div id="fuPesan" role="alert"></div>' + aksi(lain ? tombol('Atur ulang PIN', 'resetPin', p.id) : tombol('Batal', 'tutupDialog'), tombol('Simpan pengguna', 'simpanUser', null, 'utama')));
};

/* ============================================================
 * TAMPILAN SEKETIKA UNTUK KIRIMAN BELANJA, BARANG MASUK, UANG, DAN OPNAME
 * ============================================================ */
const CARA = { UANG: 'Uang belanja', KAS: 'Kas kecil', TRANSFER: 'Transfer', TEMPO: 'Tempo' };
const notaBaru = (v, d, id, item, tot) => ({ id: id, kirim: 1, t: hari(), tn: d.tanggalNota || hari(), w: hari() + ' ' + jam(), v: '', n: d.penjual, jb: d.jenis === 'SEMENTARA' ? 'Bukti sementara' : 'Nota', no: d.nomor || '', p: '', c: CARA[d.cara], u: '', jt: d.jatuhTempo || '', tot: tot, s: 'DIBELI', b: d.cara === 'KAS' || d.cara === 'UANG' ? 'LUNAS' : 'BELUM', d: 0, o: v.u.nama, saya: 1, aj: '', f: '', al: '', tb: '', i: item });
const uangHitung = (v, id, f) => ganti(v.uang, id, x => { const n = f(x); return Object.assign(n, { r: bul(x.j - (n.n === undefined ? x.n : n.n) - (n.b === undefined ? x.b : n.b)) }); });
Object.assign(LAPIS, {
  'permintaan.kembali'(v, d) { const p = v.prm.find(x => x.id === d.id); if (!p) return; const batal = d.cara === 'BATAL', n = x => batal ? x.x : (d.item.find(y => y.k === x.k) || { j: 0 }).j; p.i.forEach(x => { if (!x.l && x.x > 0 && n(x)) stokUbah(v, x.k, b => ({ q: bul(b.q + n(x)), b: bul(b.b + n(x)) })); }); ganti(v.prm, d.id, y => ({ g: batal ? 'DIBATALKAN' : y.g, s: batal ? 'DIBATALKAN' : y.s, i: y.i.map(x => x.l || !(x.x > 0) || !n(x) ? x : Object.assign({}, x, { x: bul(x.x - n(x)) })) })); },
  'belanja.massal'(v, d, id) { d.item.forEach((x, i) => v.blj.unshift({ id: id + i, kirim: 1, t: d.tanggal, k: x.k, j: x.j, s: 'DIMINTA', u: d.untuk || 'Gudang', c: d.catatan || '', o: v.u.nama, i: '', d: 0, h: 0, n: '', cb: '' })); },
  'permintaan.dadakan'(v, d, id) { v.prm.unshift({ id: id, dd: 1, kirim: 1, w: hari() + ' ' + jam(), t: d.tgl || hari(), d: d.divisi, o: d.penerima, g: 'DISERAHKAN', s: 'DISERAHKAN', z: 1, p: d.penerima, c: d.catatan || '', i: d.item.map(x => ({ k: x.k, j: x.j, s: x.j, x: x.j, a: '' })) }); d.item.forEach(x => stokUbah(v, x.k, b => ({ q: bul(b.q - x.j), b: Math.max(0, bul(b.b - x.j)) }))); },
  'pengajuan.kirim'(v, d) { ganti(v.aju, d.id, () => ({ c: 'Dikirim ke owner ' + tgl(hari()) })); },
  'belanja.catat'(v, d) {
    let sisa = d.kosong ? 0 : d.j, harga = d.kosong ? 0 : d.total; const l = v.blj.filter(b => d.ids.indexOf(b.id) >= 0 || (b.i && b.i === d.id));
    const isiB = { s: d.kosong ? 'TIDAK TERSEDIA' : 'DIBELI', i: d.id, cb: d.catatan || '' };
    if (!l.length && !d.kosong) return v.blj.unshift(Object.assign({ id: d.id + '~', kirim: 1, t: hari(), k: d.k, j: d.j, u: 'Gudang', c: '', o: v.u.nama, n: '', d: d.j, h: d.total }, isiB));
    l.forEach(b => { ganti(v.blj, b.id, () => Object.assign({ d: sisa, h: harga }, isiB)); sisa = 0; harga = 0; });
  },
  'nota.buat'(v, d, id) {
    const o = {}; v.blj.forEach(b => { if (d.beli.indexOf(b.i) >= 0) { const g = o[b.i] = o[b.i] || { k: b.k, j: 0, f: 1, h: 0, tj: [], mt: [] }; g.j = bul(g.j + b.d); g.h += b.h; ganti(v.blj, b.id, () => ({ n: id })); } });
    const n = notaBaru(v, d, id, Object.values(o), d.total), u = d.cara === 'UANG' && v.uang.find(x => x.s === 'DITERIMA'); if (u) { n.u = u.id; uangHitung(v, u.id, x => ({ n: x.n + d.total })); } v.nota.unshift(n);
  },
  'nota.masuk'(v, d, id) { const n = notaBaru(v, d, id, d.item.map(x => ({ k: x.k, j: x.j, f: x.f, h: x.j * x.h, tm: bul(x.j * x.f), tj: [{ t: x.tujuan.t, d: x.tujuan.d, b: x.tujuan.b, j: bul(x.j * x.f) }] })), jml(d.item, x => x.j * x.h)); n.s = 'DITIMBANG'; v.nota.unshift(n); d.item.forEach(x => { if (x.tujuan.t === 'GUDANG') stokUbah(v, x.k, b => ({ q: bul(b.q + x.j * x.f), b: bul(b.b + x.j * x.f) })); }); },
  'nota.timbang'(v, d) {
    ganti(v.nota, d.id, n => ({ s: 'DITIMBANG', al: d.alasan || '', tb: v.u.nama, i: n.i.map((i, x) => Object.assign({}, i, { tm: d.item[x].timbang, tl: d.item[x].tolak, tj: d.item[x].tujuan })) }));
    v.blj.filter(b => b.n === d.id).forEach(b => ganti(v.blj, b.id, () => ({ s: 'DITIMBANG' })));
    d.item.forEach(x => x.tujuan.forEach(t => { if (t.t === 'GUDANG') stokUbah(v, x.k, b => ({ q: bul(b.q + t.j), b: bul(b.b + t.j) })); }));
  },
  'nota.cocok'(v, d) { ganti(v.nota, d.id, () => ({ s: 'COCOK', al: '' })); },
  'nota.selisih'(v, d) { ganti(v.nota, d.id, () => ({ s: 'SELISIH', al: d.alasan })); },
  'uang.terima'(v, d) { ganti(v.uang, d.id, () => ({ s: 'DITERIMA' })); },
  'uang.biaya'(v, d, id) { uangHitung(v, d.idUang, x => ({ b: x.b + d.jumlah, by: x.by.concat({ id: id, n: d.jenis, j: d.jumlah, c: d.catatan, kirim: 1 }) })); },
  'uang.hapusBiaya'(v, d) { const u = v.uang.find(x => x.by.some(b => b.id === d.id)); if (u) uangHitung(v, u.id, x => ({ b: x.b - x.by.find(b => b.id === d.id).j, by: x.by.filter(b => b.id !== d.id) })); },
  'uang.lapor'(v, d) { ganti(v.uang, d.id, () => ({ s: 'DILAPORKAN', l: d.sisa })); },
  'pengajuan.kembalikan'(v, d) { ganti(v.aju, d.id, () => ({ s: 'DIKEMBALIKAN', c: d.alasan })); },
  'opname.kirim'(v, d, id) { d.item.slice().reverse().forEach(x => { const b = v.brg.find(y => y.k === x.k); v.opn.unshift({ id: 'Mengirim…', kirim: 1, t: hari(), k: x.k, b: b.q, f: x.f, a: x.a, s: Math.abs(b.q - x.f) < 1e-6 ? 'SESUAI' : 'KIRIM', o: v.u.nama, p: '', x: '' }); stokUbah(v, x.k, () => ({ ho: hari() })); }); },
  'opname.putus'(v, d) { v.opn = v.opn.map(x => x.id === d.id && d.k.indexOf(x.k) >= 0 ? Object.assign({}, x, { s: d.tolak ? 'DITOLAK' : 'DISETUJUI', x: d.alasan || '' }) : x); },
  'kedaluwarsa.selesai'(v, d) { v.kdl = v.kdl.filter(x => !(x.i === d.i && x.k === d.k)); }
});
STATUS.KIRIM = ['Mengirim', 'tunggu'];
Object.assign(PERBAIKI, {
  'belanja.massal'(d) { if (d.untuk) { S.draf.tb = { t: d.tanggal, u: d.untuk, c: d.catatan || '', i: d.item.map(x => ({ k: x.k, j: x.j })) }; return ke('belanjabaru'); } const i = {}; d.item.forEach(x => { i[x.k] = x.j; }); S.draf.massal = { t: d.tanggal, i: i, c: d.catatan || '' }; ke('massal'); },
  'permintaan.dadakan'(d) { S.draf.ambil = { tgl: d.tgl, divisi: d.divisi, penerima: d.penerima, catatan: d.catatan || '', item: d.item.map(x => ({ k: x.k, j: x.j })) }; ke('ambil', null, 1); },
  'belanja.catat'(d) { ke('dbelanja', null, 1); lembarBeli({ k: d.k, ids: d.ids, j: 0, u: {}, d: d.j || 0, h: d.total || 0, i: d.id, cb: d.catatan }); },
  'nota.buat'(d) { S.draf.nota = { penjual: d.penjual, jenis: d.jenis, nomor: d.nomor, cara: d.cara, jatuhTempo: d.jatuhTempo, foto: d.foto, tidak: {}, total: d.total }; belumNota().forEach(x => { if (d.beli.indexOf(x.i) < 0) S.draf.nota.tidak[x.i] = 1; }); ke('notabaru'); },
  'nota.masuk'(d) { S.draf.masuk = { penjual: d.penjual, tanggalNota: d.tanggalNota, nomor: d.nomor, cara: d.cara, jatuhTempo: d.jatuhTempo, foto: d.foto, item: d.item.map(x => ({ k: x.k, j: x.j, f: x.f, h: x.h, t: dariT(x.tujuan), kd: x.kd })) }; ke('masukbrg', null, 1); S.ui.tabMsk = 'nota'; gambar(); },
  'nota.timbang'(d) { S.draf['timbang_' + d.id] = { a: d.alasan, i: d.item.map(x => ({ k: x.k, tb: x.timbang, tl: x.tolak, kd: x.kedaluwarsa, tj: x.tujuan })) }; if (luas()) { S.ui.tabMsk = 'timbang'; S.ui.pilNota = d.id; ke('masukbrg', null, 1); } else ke('timbang', d.id); },
  'opname.kirim'(d) { S.draf.opname = { i: {} }; d.item.forEach(x => { S.draf.opname.i[x.k] = { f: x.f, a: x.a || '' }; }); ke('opname', null, 1); }
});
/* ============================================================
 * HALAMAN MASUK
 * Gaya dan gambar ada di sini supaya Stylesheet.html tidak perlu ikut diganti. Semua gambar digambar sendiri, tanpa berkas luar.
 * ============================================================ */
const GAYA_MASUK = '<style>.gm{margin:-16px;min-height:calc(100% + 32px);display:grid;grid-template-rows:auto 1fr;background:var(--kartu)}.gmG{background:#17573f;color:#fff;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:20px 20px 0}.gmG .merek{display:flex;align-items:center;gap:12px;font-weight:700;font-size:16px;position:relative}.gmG .logo{background:#f8efdc;color:#17573f;width:40px;height:40px;border-radius:10px}.gmG .logo svg{width:22px;height:22px}.gmG h2{display:none}.gmR{width:100%;max-width:440px;height:auto;margin:12px auto 0;fill:none;stroke:none;display:block;position:relative;overflow:visible}.gmF .pin input::placeholder{letter-spacing:normal;font-weight:400}.gmF{padding:28px 20px 24px;display:grid;justify-items:center;align-content:start}.gmF form{width:100%;max-width:400px;display:flex;flex-direction:column;gap:18px}.gmF .tombol{min-height:50px}.gmM{color:var(--teks2);width:44px;height:44px;margin-right:-10px;display:grid;place-items:center;border-radius:10px;flex:none}' +
  '@media(min-width:768px){.gm{margin:-24px;min-height:calc(100% + 48px)}}@media(min-width:900px){.gm{grid-template-rows:none;grid-template-columns:minmax(0,1.15fr) minmax(400px,1fr)}.gmG{padding:36px 48px 0}.gmG h2{display:block;font-size:36px;line-height:44px;letter-spacing:-.025em;max-width:480px;margin:32px 0 0;text-wrap:balance}.gmR{max-width:none;width:auto;max-height:62vh;margin:24px auto 0;max-width:100%}.gmF{align-content:center;padding:40px 48px}.gmF h1{font-size:30px;line-height:38px}}@media(max-width:899px){.gmR{max-height:34vh}}@media(max-height:700px) and (max-width:899px){.gmR{max-height:25vh}}@media(max-height:560px) and (max-width:899px){.gmR{display:none}.gmG{padding-bottom:20px}}' +
  // gerak: isi rak tersusun sekali saat halaman dibuka, timbangan bergerak selagi server memeriksa
  '.gk,.gd,.piring{transform-box:fill-box}.sibuk .gmF .tombol.utama:disabled{background:var(--utama)!important;color:var(--utama-teks)!important;opacity:1}.awal .gk{animation:gmSusun .55s cubic-bezier(.2,.8,.3,1) backwards;animation-delay:calc(var(--i)*70ms)}@keyframes gmSusun{from{transform:translateY(-22px);opacity:0}}' +
  '.gd{transform-origin:50% 100%}@media(min-width:900px){.gd{animation:gmAyun 7s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-2s)}}@keyframes gmAyun{from{transform:rotate(-1.6deg)}to{transform:rotate(2deg)}}' +
  '.gmR .jarum{transform-box:view-box;transform-origin:390px 452px}.sibuk .jarum{animation:gmJarum 1.5s ease-in-out infinite}@keyframes gmJarum{0%,100%{transform:rotate(-70deg)}50%{transform:rotate(60deg)}}.sibuk .piring{animation:gmPiring .75s ease-in-out infinite alternate}@keyframes gmPiring{to{transform:translateY(5px)}}' +
  '.putar{width:18px;height:18px;border-radius:50%;border:2.5px solid currentColor;border-right-color:transparent;animation:gmPutar .8s linear infinite;flex:none}@keyframes gmPutar{to{transform:rotate(1turn)}}.gmF .masuk.salah{animation:gmGeleng .35s}@keyframes gmGeleng{25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}</style>';
/** Rak gudang: toples, sirup, peti sayur, telur, karung, dan timbangan. */
function gambarRak() {
  const K = '#dba35c', KG = '#b97f3c', KR = '#f8efdc', KR2 = '#e8d7b5', MN = '#b1f0d0', TM = '#e0694a', DN = '#6fb98f', DN2 = '#4c9a70', GL = '#0e4531', TL = '#f1c795', KN = '#f2bd4b';
  const r = (x, y, w, h, f, q) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q || 0) + '" fill="' + f + '"/>', c = (x, y, q, f) => '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"/>', p = (d, f) => '<path d="' + d + '" fill="' + f + '"/>', g = (d, s, w) => '<path d="' + d + '" stroke="' + s + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const papan = y => r(40, y, 560, 14, K, 3) + r(40, y + 14, 560, 5, KG), label = (x, y) => r(x, y - 1, 46, 26, KR, 4) + g('M' + (x + 8) + ' ' + (y + 12) + 'l5 5l8 -9', '#17573f', 3) + r(x + 26, y + 7, 13, 3, KR2, 1) + r(x + 26, y + 14, 9, 3, KR2, 1);
  const toples = (x, y, f, t) => r(x, y - 74, 54, 74, '#d9efe4', 10) + r(x + 5, y - 74 + t, 44, 69 - t, f, 6) + r(x + 4, y - 86, 46, 15, KG, 4), botol = (x, y, f) => r(x + 9, y - 104, 12, 24, f, 2) + r(x + 7, y - 110, 16, 11, KR, 3) + p('M' + x + ' ' + (y - 62) + 'q0 -20 15 -20q15 0 15 20v62h-30z', f) + r(x, y - 48, 30, 26, KR);
  const karung = (x, y, w, h, f, f2) => p('M' + (x + 8) + ' ' + (y - h + 16) + 'q' + (w / 2 - 8) + ' 12 ' + (w - 16) + ' 0q12 ' + (h * .5) + ' 6 ' + (h - 22) + 'q-1 6 -8 6h-' + (w - 12) + 'q-7 0 -8 -6q-6 -' + (h * .5) + ' 6 -' + (h - 22) + 'z', f) + p('M' + (x + 12) + ' ' + (y - h + 18) + 'l-6 -18q' + (w / 2 - 6) + ' 10 ' + (w - 12) + ' 0l-6 18q-' + (w / 2 - 12) + ' 10 -' + (w - 24) + ' 0z', f2);
  const peti = (x, y, w) => r(x, y - 50, w, 14, K, 2) + r(x, y - 32, w, 14, K, 2) + r(x, y - 14, w, 14, K, 2) + r(x + 6, y - 50, 9, 50, KG) + r(x + w - 15, y - 50, 9, 50, KG), daun = (x, y, s, a, f) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')">' + p('M0 0C-34 -26 -38 -84 0 -124C38 -84 34 -26 0 0Z', f) + '</g>';
  const tomat = (x, y) => c(x, y, 15, TM) + p('M' + (x - 7) + ' ' + (y - 14) + 'l7 4l7 -4l-3 7h-8z', DN2), telur = (x, y) => '<ellipse cx="' + x + '" cy="' + y + '" rx="11" ry="14" fill="' + TL + '"/>';
  let h = '<svg class="gmR" viewBox="0 0 640 500" aria-hidden="true" focusable="false">';
  let urut = 0; const susun = x => '<g class="gk" style="--i:' + (urut++) + '">' + x + '</g>', ayun = (i, x) => '<g class="gd" style="--i:' + i + '">' + x + '</g>';
  h += ayun(0, daun(62, 330, 2.5, -24, '#1d6348')) + ayun(1, daun(590, 300, 2.7, 26, '#1d6348')) + ayun(2, daun(330, 190, 1.7, 4, '#1d6348'));
  h += r(52, 30, 14, 470, KG, 3) + r(574, 30, 14, 470, KG, 3);
  // rak atas
  h += susun(toples(92, 156, '#7a4a2b', 16) + toples(156, 156, TM, 30) + toples(220, 156, KN, 10)) + susun(botol(302, 156, '#c2452f') + botol(340, 156, DN2) + botol(378, 156, '#e39a2d')) + susun(r(438, 92, 108, 64, KR2, 4) + r(438, 92, 108, 14, KR, 4) + r(482, 92, 20, 30, K)) + papan(156) + label(150, 162) + label(330, 162) + label(470, 162);
  // rak tengah
  h += susun([118, 142, 170, 198].map((x, i) => daun(x, 282, .42, -22 + i * 15, i % 2 ? DN : DN2)).join('') + tomat(112, 274) + tomat(142, 268) + tomat(172, 273) + tomat(202, 270) + tomat(128, 280) + tomat(187, 280) + peti(88, 324, 138));
  h += susun([0, 1, 2, 3, 4, 5].map(i => telur(268 + i * 24, 296)).join('') + p('M252 300h152l-8 24h-136z', '#8aa79a') + r(252, 296, 152, 8, '#a9c2b6', 3));
  h += susun(p('M446 324v-62q0 -10 10 -10h20q10 0 10 10v62z', MN) + r(446, 276, 40, 26, KR) + r(454, 240, 24, 14, KG, 3) + p('M500 324v-50q0 -8 8 -8h30q8 0 8 8v50z', KN) + r(500, 284, 46, 22, KR) + r(498, 258, 50, 11, GL, 3)) + papan(324) + label(130, 330) + label(262, 330) + label(474, 330);
  // lantai
  h += susun(karung(86, 482, 104, 122, KR, KR2) + g('M138 408v44M138 420q-14 -2 -16 -13q14 0 16 13M138 420q14 -2 16 -13q-14 0 -16 13M138 436q-14 -2 -16 -13q14 0 16 13M138 436q14 -2 16 -13q-14 0 -16 13', KG, 3) + karung(196, 482, 88, 98, KR2, KR));
  h += susun(p('M330 482l14 -58h92l14 58z', KR) + c(390, 452, 22, '#fff') + '<g class="jarum">' + g('M390 452l9 -13', TM, 4) + '</g>' + g('M390 434v4M372 452h4M404 452h4', GL, 3) + r(382, 408, 16, 18, KG) + '<g class="piring">' + p('M318 392h144q-4 18 -24 18h-96q-20 0 -24 -18z', MN) +
    [[352, -34, DN2], [372, -12, DN], [396, 6, DN2], [418, 24, DN], [434, 40, DN2]].map(x => daun(x[0], 394, .46, x[1], x[2])).join('') + p('M340 392q-2 -22 16 -24q8 12 4 24zM404 392q0 -26 18 -26q10 12 4 26z', '#f08a3c') + '</g>');
  h += susun(peti(482, 482, 84) + peti(490, 430, 68)) + r(-1500, 482, 3640, 40, GL);
  return h + '</svg>';
}
const salamMasuk = () => { const j = Number(jam().slice(0, 2)); return j < 11 ? 'Selamat pagi' : j < 15 ? 'Selamat siang' : j < 18 ? 'Selamat sore' : 'Selamat malam'; };
let sudahTersusun = false;
const merekMasuk = () => lambang(48) + 'Gudang Kebon Djati';
const bungkusMasuk = f => { const baru = !sudahTersusun; if (baru) setTimeout(() => { sudahTersusun = true; }, 1300); return GAYA_MASUK + '<div class="gm' + (baru ? ' awal' : '') + (S.ui.masukSibuk ? ' sibuk' : '') + '"><div class="gmG"><div class="merek">' + merekMasuk() + '</div><h2>Setiap barang tercatat, dari datang sampai dipakai.</h2>' + gambarRak() + '</div><div class="gmF">' + f + '</div></div>'; };
/** Status memeriksa dipasang langsung di halaman, supaya gambar tidak dimulai ulang dan isian tetap ada. */
let tLama = 0;
function tandaiSibuk(b, teks) {
  const g = document.querySelector('.gm'); if (g) g.classList.add('sibuk'); b.disabled = true; b.innerHTML = '<span class="putar"></span><span role="status">' + teks + '</span>';
  clearTimeout(tLama); tLama = setTimeout(() => { const x = b.isConnected && b.disabled && b.querySelector('[role=status]'); if (x) x.textContent = 'Masih menghubungi server…'; }, 5000);
}
HAL.masuk = () => {
  const u = S.ui, x = u.masukSalah || {}, kunci = x.kode === 'TERKUNCI', sibuk = u.masukSibuk;
  return bungkusMasuk('<form class="' + (kunci ? 'redam' : '') + '" data-f="masuk"><div><h1>' + salamMasuk() + '</h1><p class="redup" style="margin-top:4px">Masuk dengan akun gudang Anda.</p></div>' +
    (kunci ? info('masalah', 'kunci', e(x.pesan)) : u.masukInfo ? info('tunggu', 'awas', e(u.masukInfo)) : '') +
    bidang('Username', '<div class="masuk ' + (x.kode === 'USERNAME' ? 'salah' : '') + '"><input name="username" id="fUser" autocomplete="username" autocapitalize="none" spellcheck="false" data-i="masukUser" value="' + e(u.user || '') + '" placeholder="Username Anda"></div>', x.kode === 'USERNAME' && x.pesan) +
    bidang('PIN', '<div class="masuk pin ' + (x.kode === 'PIN' ? 'salah' : '') + '"><input name="pin" id="fPin" type="password" inputmode="numeric" maxlength="6" autocomplete="current-password" placeholder="6 angka"' + (kunci ? ' disabled' : '') + '><button type="button" class="gmM" data-a="lihatPin" aria-label="Tampilkan PIN" aria-pressed="false"' + (kunci ? ' disabled' : '') + '>' + MATA + '</button></div>', !kunci && x.kode !== 'USERNAME' && x.pesan) +
    '<button class="tombol utama"' + (kunci || sibuk ? ' disabled' : '') + '>' + (sibuk ? 'Memeriksa…' : 'Masuk') + '</button><p class="tengah redup kecil">Lupa PIN? Hubungi pemilik.</p></form>');
};
const MATA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
AKSI.lihatPin = () => { const f = el('fPin'), b = document.querySelector('.gmM'), buka = f.type === 'password'; f.type = buka ? 'text' : 'password'; b.setAttribute('aria-pressed', buka); b.setAttribute('aria-label', buka ? 'Sembunyikan PIN' : 'Tampilkan PIN'); b.style.color = buka ? 'var(--utama)' : ''; f.focus(); };
HAL.pinbaru = () => bungkusMasuk('<form data-f="pin"><div><h1>Buat PIN baru</h1><p class="redup" style="margin-top:6px">Demi keamanan, ganti PIN awal Anda dengan PIN 6 angka baru sebelum mulai menggunakan aplikasi.</p></div>' + mataPin('fBaru', 'PIN 6 angka baru', 'new-password') + mataPin('fUlang', 'Ulangi PIN 6 angka baru', 'new-password') + '<div id="pinPesan" role="alert"></div><button class="tombol utama">Simpan PIN &amp; Masuk</button></form>');

/* ============================================================
 * PERISTIWA DAN MULAI
 * ============================================================ */
AKSI.menu = x => { tutupDialog(); if (x !== S.hal) S.ui.cari = ''; ke(x, null, 1); }; AKSI.ke = (x, t) => { tutupDialog(); if (x === 'barang') S.ui.fbr = null; ke(x, t.dataset.p); }; AKSI.mundur = mundur; AKSI.tutupDialog = tutupDialog;
AKSI.perbaiki = rid => { const g = S.gagal.find(x => x.rid === rid); S.gagal = S.gagal.filter(x => x !== g); simpanAntre(); PERBAIKI[g.aksi](g.data); simpanDraf(); };
AKSI.hapusGagal = rid => { S.gagal = S.gagal.filter(x => x.rid !== rid); simpanAntre(); gambar(); };
document.addEventListener('click', ev => { const t = ev.target.closest('[data-a]'); if (!t || t.disabled) return; const f = AKSI[t.dataset.a]; if (f) f(t.dataset.x, t); });
const isiUbah = ev => { const t = ev.target, f = t.dataset && INPUT[t.dataset.i]; if (!f) return; const perubahan = t.tagName === 'SELECT' || t.type === 'date' || t.type === 'file'; if ((ev.type === 'change') !== perubahan) return; if ('rp' in t.dataset) ribuan(t); f(t.value, t.dataset.x, t); };
/** Pemisah ribuan muncul sambil mengetik, posisi kursor tetap. */
function ribuan(t) { const k = t.value.slice(0, t.selectionStart).replace(/\D/g, '').length, d = t.value.replace(/\D/g, '').slice(0, 13); t.value = d ? fRp.format(Number(d)) : ''; let p = 0, n = 0; while (n < k && p < t.value.length) if (/\d/.test(t.value[p++])) n++; t.setSelectionRange(p, p); }
document.addEventListener('input', isiUbah); document.addEventListener('change', isiUbah);
document.addEventListener('keydown', ev => { const t = ev.target; if ((ev.key === 'Enter' || ev.key === ' ') && t.tagName === 'TR' && t.dataset.a) { ev.preventDefault(); t.click(); } });
document.addEventListener('focusin', ev => { if (ev.target.inputMode === 'decimal' || (ev.target.dataset && 'rp' in ev.target.dataset)) { const t = ev.target, v = t.value; setTimeout(() => { if (t.select && t.value === v && document.activeElement === t) t.select(); }); } });
document.addEventListener('focusout', ev => { const t = ev.target; if (t.inputMode === 'decimal' && t.dataset.i && !('rp' in t.dataset)) { const n = num(t.value); t.value = n === null ? (t.dataset.i === 'jmlMinta' ? '0' : '') : isian(n); } if (S.basi) setTimeout(() => { if (S.basi) segarkan(); }, 200); });
document.addEventListener('submit', ev => { ev.preventDefault(); const f = FORM[ev.target.dataset.f]; if (f) f(ev.target); });
el('dialog').addEventListener('click', ev => { if (ev.target === el('dialog')) tutupDialog(); });
window.addEventListener('online', () => { S.tunda = 0; if (S.antre.length) proses(); else sinkron(); });
window.addEventListener('pagehide', simpanSekarang);
matchMedia('(min-width:1024px)').addEventListener('change', () => { if (saya()) segarkan(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) simpanSekarang(); else { proses(); sinkron(); } });
setInterval(() => { if (!document.hidden) sinkron(); }, 60000);
const saatKembali = () => { if (el('dialog').open) { tutupDialog(); if (GKD) catatLangkah(); } else if (S.tumpuk.length) mundur(); };
try { if (GKD) GKD.saatKembali(saatKembali); else google.script.history.setChangeHandler(saatKembali); } catch (x) { /* pratinjau */ }

(function mulai() {
  if (LS.baca('tema') === 'gelap') document.documentElement.dataset.tema = 'gelap';
  const s = LS.baca('sesi'), d = LS.baca('data');
  if (s && s.t && d && d.d && d.d.u && d.d.u.id === s.id) { S.token = s.t; S.versi = d.v; S.data = d.d; muatPribadi(); ke(menu()[0][0], null, 1); if (S.antre.length) proses(); else sinkron(); }
  else {
    if (GKD && !GKD.siap) S.ui.masukInfo = 'Alamat server belum diisi. Isi GAS_URL di js/config.js dengan alamat aplikasi web yang berakhiran /exec.';
    ke('masuk', null, 1);
    api('hangat', { logo: LOGO().v }).then(pasangLogo).catch(() => { if (GKD && GKD.siap && !S.token) roti('Server gudang belum dapat dihubungi. Periksa koneksi internet, lalu coba lagi.', 1); });
  } // menghangatkan cache selagi pengguna mengetik PIN
})();

})();
