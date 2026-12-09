# Surat Izin Doom

Generator surat izin sakit parodi dari **dr. Victor von Doom**, dokter fiktif di Klinik Castle Doom, Latveria. Isi formulir di browser, pratinjau surat, lalu unduh sebagai **JPEG ukuran A4**.

> Proyek penggemar untuk hiburan. Gunakan data rekaan dan jangan pakai hasilnya sebagai surat izin sungguhan.

![Formulir alamat dan pratinjau surat A4 di Surat Izin Doom](docs/preview.png)

## Fitur

- **Formulir untuk HP dan desktop.** Isi nama, umur, pekerjaan, alamat, dan lama istirahat.
- **Alamat yang bisa diketik langsung.** Isi provinsi, kabupaten atau kota, kecamatan, desa atau kelurahan, serta detail seperti jalan dan nomor rumah.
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

## Lisensi

Kode proyek menggunakan GPL-3.0. [Lisensi proyek](LICENSE)

Font antarmuka disertakan sesuai SIL Open Font License. [Lisensi Barlow Condensed](assets/fonts/barlow-condensed-900-OFL.txt) · [Lisensi DM Sans](assets/fonts/dm-sans-400-800-OFL.txt)

