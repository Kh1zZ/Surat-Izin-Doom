# Surat Izin Doom

Generator surat izin sakit parodi dari **dr. Victor von Doom**, dokter fiktif di Klinik Castle Doom, Latveria. Isi formulir di browser, pratinjau surat, lalu unduh sebagai **JPEG ukuran A4**.

> Proyek penggemar untuk hiburan. Gunakan data rekaan dan jangan pakai hasilnya sebagai surat izin sungguhan.

![Formulir alamat dan pratinjau surat A4 di Surat Izin Doom](docs/preview.png)

## Fitur

- **Formulir untuk HP dan desktop.** Isi nama, umur, pekerjaan, alamat, dan lama istirahat.
- **Pilihan wilayah Indonesia berjenjang.** Pilih provinsi, kabupaten atau kota, kecamatan, lalu desa atau kelurahan. Ketik detail seperti nama jalan dan nomor rumah.
- **JPEG siap dipratinjau.** Surat berukuran A4 (210 × 297 mm), memakai Times New Roman 12 pt saat font tersebut tersedia, dan memuat nomor surat acak serta tanggal zona waktu Jakarta.
- **Pemrosesan lokal.** HTML, CSS, JavaScript, dan Canvas menghasilkan gambar di browser. Data formulir tidak dikirim ke server.

## Jalankan di komputer

```sh
git clone https://github.com/Kh1zZ/Surat-Izin-Doom.git
cd Surat-Izin-Doom
python -m http.server 8000
```

Buka [localhost:8000](http://localhost:8000), isi formulir, pilih **Buat surat**, lalu klik **Unduh JPEG**. Situs statis ini bisa dijalankan tanpa instalasi paket JavaScript.

Jalankan pengujian dengan `node --test tests/letter.test.mjs`.

## Data wilayah dan lisensi

Wilayah Indonesia memakai snapshot [cahyadsn/wilayah](https://github.com/cahyadsn/wilayah/tree/1d4becadb3264f6616475f941a4840877c8f3661/db) sesuai Kepmendagri 300.2.2-2430 Tahun 2025. Data disimpan di repo dan dimuat per provinsi. [Lisensi data wilayah](assets/wilayah/LICENSE.txt)

Kode proyek menggunakan GPL-3.0. [Lisensi proyek](LICENSE)

