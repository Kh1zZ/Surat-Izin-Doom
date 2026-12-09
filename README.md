# Surat-Izin-Doom

Generator surat izin parodi dari Klinik Castle Doom. Isi data pasien, pilih **Buat surat**, lalu unduh pratinjau sebagai JPEG A4 (210 × 297 mm). Data formulir diolah di browser. JPEG memakai Times New Roman 12 pt pada ukuran cetak A4, dengan font serif pengganti jika Times New Roman tidak tersedia di perangkat.

## Menjalankan

Jalankan server statis dari folder proyek, misalnya dengan `python -m http.server 8000`, lalu buka [localhost:8000](http://localhost:8000). Untuk hosting, sajikan `index.html`, `styles.css`, ketiga file `.mjs`, dan folder `assets/` dari direktori yang sama.

## Data wilayah

Dropdown memakai snapshot [cahyadsn/wilayah](https://github.com/cahyadsn/wilayah/tree/1d4becadb3264f6616475f941a4840877c8f3661/db) sesuai Kepmendagri 300.2.2-2430 Tahun 2025. Data dibagi per provinsi dan dilayani dari situs ini. Lisensi MIT ada di `assets/wilayah/LICENSE.txt`.

## Pengujian

```sh
node --test tests/letter.test.mjs
```

