# R2 NUSANTARA — Audit teknis & visual per komponen

Tanggal audit: 2026-12-05  
Basis audit: `main` pada commit `0e786dabb0e95540c5b0c610c242460c79fe57bc`  
Branch tindak lanjut: `audit/homepage-component-finalization-2026-12`

## Ruang lingkup dan batas keamanan

Audit ini dibatasi pada pengalaman homepage, komponen presentasi, stylesheet homepage, dan pemeriksaan statis. Tidak ada perubahan pada API transaksi, checkout, keranjang, validasi order, pembayaran/QRIS, autentikasi/admin, Supabase/database, data produk, environment variables, atau konfigurasi deployment produksi.

## Temuan dan penyesuaian

| Komponen | Temuan | Tindak lanjut |
|---|---|---|
| Header & navigasi | Struktur navigasi desktop/mobile dan akses keranjang tersedia. Header memakai interval sinkronisasi keranjang. | Pertahankan perilaku; uji menu mobile, fokus keyboard, dan safe-area pada perangkat nyata. |
| Hero & CTA | Hirarki merek, CTA katalog, CTA sistem, dan panel katalog live tersedia. | Pertahankan visual Navy/White/Champagne Gold; validasi crop gambar dan keterbacaan pada 360/390/430 px. |
| Katalog live homepage | Request katalog tidak memiliki timeout atau retry; payload tidak divalidasi sebagai array. | Ditambahkan timeout 7 detik per percobaan, satu retry dengan jeda singkat, validasi bentuk payload, dan abort saat komponen dilepas. Endpoint tetap `GET /api/products?limit=8`. |
| Pilar layanan | Carousel empat pilar memiliki kontrol dan status katalog. | Pertahankan struktur; uji kontrol keyboard, aria-live, dan teks status pada kondisi loading/error/sukses. |
| Kartu produk | Komponen memformat harga, status ketersediaan, varian, favorit, dan kontrol kuantitas. | Tidak mengubah perilaku cart/order; perlu visual regression untuk teks panjang, harga, thumbnail, dan disabled state. |
| Reveal & motion | CSS fail-open memaksa opacity/visibility konten homepage tetap tampil; motion tidak boleh menentukan keberadaan konten. | Pertahankan fail-open; animasi dekoratif harus tetap non-blocking dan menghormati reduced-motion. |
| FAQ, lokasi, footer | Bagian FAQ, jam operasional, lokasi gudang, dan footer tersedia. | Pertahankan konten; verifikasi tautan, urutan heading, kontras, dan layout pada breakpoint target. |
| CSS global | Satu global entrypoint memuat banyak lapisan CSS berurutan. Audit statis sudah tersedia. | Jangan hapus stylesheet hanya dari hasil pencarian statis; lakukan pemeriksaan cascade dan screenshot regression sebelum konsolidasi. |

## Kriteria verifikasi PR

- [ ] GitHub Actions CI lulus.
- [ ] Vercel Preview berstatus READY dan mengarah ke commit PR ini.
- [ ] Homepage diuji pada 360, 390, 430 px serta desktop.
- [ ] Tidak ada konten homepage yang tertinggal tersembunyi setelah scroll lambat/cepat, reload, atau reduced-motion.
- [ ] Katalog homepage berakhir pada status sukses atau fallback yang jelas, bukan loading tanpa batas.
- [ ] Header, hero, pilar, katalog, FAQ, lokasi, footer, dan navigasi mobile lolos pemeriksaan visual.
- [ ] Checkout, cart, pembayaran/QRIS, order API, login/admin, dan database tidak berubah dalam diff.
- [ ] Tidak ada merge atau deployment produksi sebelum seluruh gate ditinjau.

## Status

Perubahan kode pada branch ini hanya menambahkan ketahanan pemuatan katalog homepage. Dokumen ini merupakan hasil audit statis dan rencana verifikasi; bukan klaim bahwa screenshot lintas perangkat, end-to-end transaksi, atau pengujian browser sudah dijalankan. PR harus tetap menunggu CI dan pemeriksaan Preview.