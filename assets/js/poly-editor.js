'use strict';
/* ═══════════════════════════════════════════════════════════════════
   Editor poligon area survei — pengganti Leaflet.Draw.

   Meniru cara DJI RC Plus membuat misi area:
     • ketuk peta  → titik sudut baru
     • seret titik → pindahkan sudut, kapan saja (saat menggambar
                     maupun sesudah area jadi)
     • ketuk "+" di tengah sisi → sisipkan titik baru (bisa langsung
                     diseret)
     • ketuk titik → pilih, lalu "Hapus titik" di bilah bawah

   Leaflet.Draw dilepas karena dua hal yang tidak bisa diatur dari
   luar: tooltip hitamnya selalu muncul di sebelah titik terakhir dan
   menutupi jalur di HP, dan titiknya tidak bisa diseret selama
   menggambar. Semua keterangan kini tampil di bilah bawah, bukan di
   atas peta.

   Pakai:
     const ed = LMPoly.create(map, {
       style,                 // gaya L.polygon
       onChange(final),       // bentuk berubah; final=false saat diseret
       onFinish(),            // poligon ditutup
       onState(info),         // {mode, n, sel} — untuk menggambar bilah
       onReject(kode),        // 'silang' | 'minimal'
     });
   ═══════════════════════════════════════════════════════════════════ */

window.LMPoly = (() => {
  const PLUS =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" ' +
    'stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>';

  /* ── geometri ── */
  function silang(a, b, c, d) {
    // Apakah ruas ab memotong ruas cd (tanpa menghitung ujung yang sama).
    const o = (p, q, r) => (q.lng - p.lng) * (r.lat - p.lat) - (q.lat - p.lat) * (r.lng - p.lng);
    const d1 = o(c, d, a), d2 = o(c, d, b), d3 = o(a, b, c), d4 = o(a, b, d);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  }

  /** Sisi mana pun yang saling memotong pada cincin tertutup. */
  function cincinSilang(pts) {
    const n = pts.length;
    if (n < 4) return false;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      for (let j = i + 1; j < n; j++) {
        // sisi bertetangga berbagi titik — bukan persilangan
        if (j === i || (j + 1) % n === i || (i + 1) % n === j) continue;
        if (silang(a, b, pts[j], pts[(j + 1) % n])) return true;
      }
    }
    return false;
  }

  /** Jalur terbuka (saat menggambar) yang saling memotong. */
  function jalurSilang(pts) {
    for (let i = 0; i < pts.length - 1; i++) {
      for (let j = i + 2; j < pts.length - 1; j++) {
        if (silang(pts[i], pts[i + 1], pts[j], pts[j + 1])) return true;
      }
    }
    return false;
  }

  function create(map, opts) {
    const o = Object.assign({ onChange() {}, onFinish() {}, onState() {}, onReject() {} }, opts);

    let pts = [];          // L.LatLng[]
    let mode = 'idle';     // idle | draw | edit
    let sel = -1;

    const shape = L.polygon([], Object.assign({}, o.style, { interactive: false }));
    const garisBuka = L.polyline([], Object.assign({}, o.style, { interactive: false }));
    const lapVx = L.layerGroup();
    const lapMid = L.layerGroup();
    let vx = [], mids = [];

    const kabar = () => o.onState({ mode, n: pts.length, sel });

    /* ── gambar ── */
    function gambarBentuk() {
      if (mode === 'draw' && pts.length < 3) {
        shape.remove();
        garisBuka.setLatLngs(pts);
        if (pts.length >= 2) garisBuka.addTo(map); else garisBuka.remove();
      } else if (pts.length >= 3) {
        garisBuka.remove();
        shape.setLatLngs(pts);
        if (!map.hasLayer(shape)) shape.addTo(map);
      } else {
        shape.remove();
        garisBuka.remove();
      }
    }

    function ikonVx(i) {
      let k = 'pe-vx';
      if (i === sel) k += ' pe-sel';
      if (mode === 'draw' && i === 0 && pts.length >= 3) k += ' pe-tutup';
      if (mode === 'draw' && i === pts.length - 1) k += ' pe-akhir';
      return L.divIcon({ className: k, iconSize: [36, 36], iconAnchor: [18, 18], html: '<span></span>' });
    }

    function posMid(i) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      // Titik tengah di ruang layar, supaya tetap di tengah garis
      // yang terlihat berapa pun zoomnya.
      const pa = map.latLngToLayerPoint(a), pb = map.latLngToLayerPoint(b);
      return map.layerPointToLatLng(pa.add(pb).divideBy(2));
    }

    function gambarMid() {
      lapMid.clearLayers();
      mids = [];
      if (mode !== 'edit' || pts.length < 3) return;
      for (let i = 0; i < pts.length; i++) {
        // Sisi yang terlalu pendek di layar tidak diberi "+", supaya
        // tidak berimpit dengan titik sudutnya.
        const pa = map.latLngToContainerPoint(pts[i]);
        const pb = map.latLngToContainerPoint(pts[(i + 1) % pts.length]);
        if (pa.distanceTo(pb) < 64) { mids.push(null); continue; }
        const m = L.marker(posMid(i), {
          icon: L.divIcon({ className: 'pe-mid', iconSize: [30, 30], iconAnchor: [15, 15], html: PLUS }),
          draggable: true, zIndexOffset: 500, keyboard: false,
        });
        pasangMid(m, i);
        lapMid.addLayer(m);
        mids.push(m);
      }
    }

    function pasangMid(m, i) {
      let idx = -1;
      m.on('click', (e) => {
        L.DomEvent.stop(e);
        pts.splice(i + 1, 0, m.getLatLng());
        sel = i + 1;
        bangun();
        o.onChange(true);
      });
      m.on('dragstart', () => {
        pts.splice(i + 1, 0, m.getLatLng());
        idx = i + 1;
        sel = -1;
      });
      m.on('drag', () => {
        pts[idx] = m.getLatLng();
        gambarBentuk();
        o.onChange(false);
      });
      m.on('dragend', () => {
        if (cincinSilang(pts)) {
          pts.splice(idx, 1);
          o.onReject('silang');
        } else {
          sel = idx;
        }
        bangun();
        o.onChange(true);
      });
    }

    function bangun() {
      lapVx.clearLayers();
      vx = pts.map((p, i) => {
        const m = L.marker(p, { icon: ikonVx(i), draggable: true, zIndexOffset: 1000, keyboard: false });
        pasangVx(m, i);
        lapVx.addLayer(m);
        return m;
      });
      gambarBentuk();
      gambarMid();
      kabar();
    }

    function pasangVx(m, i) {
      let asal = null;
      m.on('click', (e) => {
        L.DomEvent.stop(e);
        if (mode === 'draw' && i === 0 && pts.length >= 3) return selesai();
        sel = sel === i ? -1 : i;
        vx.forEach((v, k) => v.setIcon(ikonVx(k)));
        kabar();
      });
      m.on('contextmenu', (e) => {
        L.DomEvent.stop(e);
        hapus(i);
      });
      m.on('dragstart', () => {
        asal = pts[i];
        lapMid.clearLayers();
      });
      m.on('drag', () => {
        pts[i] = m.getLatLng();
        gambarBentuk();
        if (mode === 'edit') o.onChange(false);
      });
      m.on('dragend', () => {
        const rusak = mode === 'edit' ? cincinSilang(pts) : jalurSilang(pts);
        if (rusak) {
          pts[i] = asal;
          o.onReject('silang');
        }
        sel = i;
        bangun();
        if (mode === 'edit') o.onChange(true);
      });
    }

    /* ── aksi ── */
    function tambah(ll) {
      const p = map.latLngToContainerPoint(ll);
      // Ketukan ganda di tempat yang sama bukan titik baru.
      if (pts.length && map.latLngToContainerPoint(pts[pts.length - 1]).distanceTo(p) < 10) return;
      if (pts.length >= 2) {
        const baru = pts.concat([ll]);
        if (jalurSilang(baru)) return o.onReject('silang');
      }
      pts.push(ll);
      sel = -1;
      bangun();
    }

    function selesai() {
      if (mode !== 'draw') return false;
      if (pts.length < 3) { o.onReject('minimal'); return false; }
      if (cincinSilang(pts)) { o.onReject('silang'); return false; }
      mode = 'edit';
      sel = -1;
      bangun();
      o.onFinish();
      return true;
    }

    function hapus(i) {
      if (i < 0 || i >= pts.length) return;
      if (mode === 'edit' && pts.length <= 3) return o.onReject('minimal');
      const sisa = pts.slice(0, i).concat(pts.slice(i + 1));
      if (mode === 'edit' && cincinSilang(sisa)) return o.onReject('silang');
      pts = sisa;
      sel = -1;
      bangun();
      if (mode === 'edit') o.onChange(true);
    }

    map.on('click', (e) => {
      if (mode === 'draw') tambah(e.latlng);
      else if (sel >= 0) {
        sel = -1;
        vx.forEach((v, k) => v.setIcon(ikonVx(k)));
        kabar();
      }
    });
    // Posisi "+" dihitung di ruang layar; perbarui setelah zoom.
    map.on('zoomend', () => { if (mode === 'edit') gambarMid(); });

    lapMid.addTo(map);
    lapVx.addTo(map);

    return {
      shape,
      get mode() { return mode; },
      get n() { return pts.length; },
      get sel() { return sel; },
      mulai() {
        pts = []; sel = -1; mode = 'draw';
        bangun();
      },
      selesai,
      urungkan() {
        if (mode === 'draw' && pts.length) hapus(pts.length - 1);
      },
      hapusTerpilih() { hapus(sel); },
      lepasPilihan() {
        if (sel < 0) return;
        sel = -1;
        vx.forEach((v, k) => v.setIcon(ikonVx(k)));
        kabar();
      },
      /** Pasang poligon jadi (impor / buka misi tersimpan). */
      setel(lls) {
        pts = lls.map((p) => L.latLng(p));
        mode = 'edit'; sel = -1;
        bangun();
      },
      bersihkan() {
        pts = []; sel = -1; mode = 'idle';
        bangun();
      },
      /** Sembunyikan/tampilkan pegangan titik (mis. saat mencetak). */
      pegangan(on) {
        if (on) { lapVx.addTo(map); lapMid.addTo(map); }
        else { lapVx.remove(); lapMid.remove(); }
      },
    };
  }

  return { create, cincinSilang };
})();
