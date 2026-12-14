'use strict';
/* ═══════════════════════════════════════════════════════════════════
   Ukurra — kuota uji coba & status langganan

   Uji coba gratis (sekali seumur akun, BUKAN per bulan):
     • 2 misi
     • 1 proyek pengolahan data

   Hitungannya disimpan di Supabase, bukan di peramban. Kalau disimpan
   lokal, menghapus data peramban akan mereset jatah dan uji cobanya
   jadi tak terbatas.

   Tanpa Supabase (mode tamu saat pengembangan), modul ini membuka semua
   batas supaya aplikasi tetap bisa dites.
   ═══════════════════════════════════════════════════════════════════ */

window.LMQuota = (() => {
  const LIMITS = { missions: 2, projects: 1 };

  let cache = null; // { plan, proUntil, missions, projects }

  const db = () => (window.LMAuth && window.LMAuth.db) || null;

  /** true kalau langganannya masih aktif.
   *
   *  'organisasi' juga berlangganan — dulu hanya 'pro' yang diakui,
   *  sehingga akun Organisasi (dan anggota timnya) diperlakukan sebagai
   *  uji coba dan disuruh membayar setelah 2 misi. Ukurra Studio sejak
   *  awal mengakui keduanya; web kini disamakan. Nilainya juga
   *  dinormalkan, karena paket bisa diisi manual lewat dasbor ("Pro",
   *  "pro " dsb.). */
  const PAKET_BAYAR = new Set(['pro', 'organisasi']);
  function isPro(row) {
    const plan = row && String(row.plan || '').trim().toLowerCase();
    if (!plan || !PAKET_BAYAR.has(plan)) return false;
    if (!row.pro_until) return true; // lifetime
    return new Date(row.pro_until).getTime() > Date.now();
  }

  /** Ambil status akun. Dibuat sekali lalu disimpan sampai ada perubahan. */
  async function load(force) {
    if (cache && !force) return cache;

    const client = db();
    const user = window.LMAuth && window.LMAuth.user;

    // Tanpa backend atau tanpa login: jangan menghalangi apa pun.
    if (!client || !user) {
      cache = { plan: 'dev', pro: true, missions: 0, projects: 0, unlimited: true };
      return cache;
    }

    const { data, error } = await client
      .from('profiles')
      .select('plan, pro_until, missions_used, projects_used')
      .eq('id', user.id)
      .maybeSingle();

    if (error) {
      // Jangan kunci pengguna karena gangguan jaringan — dan jangan
      // simpan hasil gagal ini, supaya pemanggilan berikutnya mencoba
      // membaca profil lagi alih-alih terus menganggapnya uji coba.
      console.warn('[quota] gagal membaca profil:', error.message);
      return { plan: 'unknown', pro: false, missions: 0, projects: 0, degraded: true };
    }

    const row = data || {};
    const pro = isPro(row);
    const planBersih = String(row.plan || '').trim().toLowerCase();
    cache = {
      plan: row.plan || 'free',
      pro,
      proUntil: row.pro_until || null,
      // Pernah berlangganan tapi masa aktifnya sudah lewat. Dibedakan
      // dari akun uji coba supaya pesannya "langganan berakhir, perpanjang",
      // bukan "jatah uji coba habis" — yang membuat pelanggan lama
      // mengira aplikasinya salah mengenali akun mereka.
      berakhir: !pro && PAKET_BAYAR.has(planBersih) && row.pro_until ? row.pro_until : null,
      missions: row.missions_used || 0,
      projects: row.projects_used || 0,
    };
    return cache;
  }

  /** Sisa jatah untuk satu jenis pemakaian. */
  async function remaining(kind) {
    const s = await load();
    if (s.unlimited || s.pro) return Infinity;
    return Math.max(0, LIMITS[kind] - (s[kind] || 0));
  }

  /**
   * Jalankan `run` kalau jatahnya masih ada, lalu catat pemakaiannya.
   * Kalau habis, panggil `onBlocked` supaya pemanggil menampilkan ajakan upgrade.
   *
   * Pencatatan dilakukan SETELAH `run` berhasil — kalau ekspor gagal,
   * jatah pengguna tidak ikut terpotong.
   */
  async function spend(kind, run, onBlocked) {
    let s = await load();

    if (!s.unlimited && !s.pro && !s.degraded) {
      // Sebelum menyuruh bayar, baca ulang status dari server. Status
      // yang tersimpan di memori bisa basi — mis. langganan baru aktif
      // atau paket diubah admin setelah halaman dibuka — dan pelanggan
      // yang sah tidak boleh disodori tagihan karenanya.
      if (LIMITS[kind] - (s[kind] || 0) <= 0) s = await load(true);
      const left = LIMITS[kind] - (s[kind] || 0);
      if (!s.pro && !s.degraded && left <= 0) {
        if (onBlocked) onBlocked(kind, LIMITS[kind]);
        return false;
      }
    }

    const result = await run();
    if (result === false) return false; // pemanggil membatalkan

    if (!s.unlimited && !s.pro && !s.degraded) await record(kind);
    return true;
  }

  /** Tambah satu pemakaian di server. */
  async function record(kind) {
    const client = db();
    const user = window.LMAuth && window.LMAuth.user;
    if (!client || !user) return;

    const column = kind === 'missions' ? 'missions_used' : 'projects_used';
    const { error } = await client.rpc('ukurra_use_quota', { kind: column });

    if (error) {
      console.warn('[quota] gagal mencatat pemakaian:', error.message);
      return;
    }
    if (cache) cache[kind] = (cache[kind] || 0) + 1;
  }

  /** Tanggal pendek dalam bahasa yang sedang dipakai. */
  function tanggal(iso) {
    const loc = window.LMI18n && window.LMI18n.lang === 'en' ? 'en-GB' : 'id-ID';
    return new Date(iso).toLocaleDateString(loc, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  /** Status terakhir yang sudah dimuat, tanpa ke server (boleh null). */
  const status = () => cache;

  /** Teks ringkas untuk ditampilkan di antarmuka. */
  async function label() {
    // Kalau i18n belum termuat, label tidak boleh ikut menjatuhkan panel
    // akun — lebih baik menampilkan kunci apa adanya daripada kosong.
    const T = (k, v) => (window.LMI18n ? window.LMI18n.t(k, v) : k);
    const s = await load();
    if (s.unlimited) return T('kuota.dev');
    if (s.pro) {
      if (!s.proUntil) return T('kuota.proSelamanya');
      // Format tanggal ikut bahasa yang dipilih, bukan selalu Indonesia.
      return T('kuota.proSampai', { tgl: tanggal(s.proUntil) });
    }
    const m = Math.max(0, LIMITS.missions - s.missions);
    const p = Math.max(0, LIMITS.projects - s.projects);
    if (s.berakhir) return T('kuota.berakhir', { tgl: tanggal(s.berakhir), m, p });
    return T('kuota.sisa', { m, p });
  }

  return { load, remaining, spend, label, status, tanggal, LIMITS, reset: () => (cache = null) };
})();
