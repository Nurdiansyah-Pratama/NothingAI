# NothingAI for Xiaomi Watch S4 (Model GPT — Xiaomi Vela QuickApp)

Aplikasi chat **AI model GPT** bergaya **Nothing OS (Dark Minimalist)** dalam format QuickApp (`.rpk`) khusus untuk **Xiaomi Watch S4** (HyperOS 2 / Xiaomi Vela, layar bulat `466×466` AMOLED).

Secara default menggunakan endpoint gratis **Pollinations AI** (`text.pollinations.ai`, model GPT `openai-fast`) tanpa perlu API key, dan dapat dikustomisasi lewat file `.env`.

---

## Fitur Utama

- **AI Model GPT Gratis (Tanpa API Key):** Langsung jalan lewat `@system.fetch` ke `text.pollinations.ai` (`openai-fast`).
- **Tampilan Nothing OS:** Tema OLED hitam `#000000` dengan aksen merah khas Nothing (`#e61e26`), hemat baterai di layar AMOLED.
- **Keyboard ala Wear OS (Gboard 10-9-8-3):**
  - Margin aman kiri & kanan `≥ 53px` sehingga huruf pinggir (`q`, `a`, `z`) nyaman ditekan dan tidak bentrok dengan *back gesture* Xiaomi Watch S4.
  - Kolom teks lebar 2 baris dengan *auto-scroll* + mode **CEK TEKS** layar penuh (bisa baca seluruh teks & hapus per kata `-1 KATA`).
  - Prediksi kata Bahasa Indonesia + getaran haptik (`@system.vibrator`).
- **8 Prompt Cepat Bahasa Indonesia:** Tanya cepat (Fakta Unik, Motivasi, Ide Makan, Tebak-tebakan, Tips Fokus, Frasa Inggris, Info Teknologi, Halo AI).
- **Konfigurasi Fleksibel lewat `.env`:** Bisa ubah URL endpoint atau prompt sistem tanpa menyentuh kode inti.

---

## Aplikasi & Alat yang Dibutuhkan

### Di PC / Laptop (untuk Build `.rpk`)
1. **Node.js** (disarankan v18 atau lebih baru) & `npm`
2. **`aiot-toolkit` (`2.0.5`)** — compiler resmi Xiaomi Vela QuickApp (otomatis terpasang lewat `npm install`)

### Di HP Android (untuk Memasang ke Jam)
1. **Notify for Xiaomi (Mi Band 8–11 / Watch S4)** — tersedia di Google Play Store. Digunakan untuk:
   - Memasang file aplikasi pihak ketiga (`.rpk`) ke Xiaomi Watch S4.
   - Menjadi jembatan koneksi internet dari HP ke jam (`@system.fetch`).
2. **Mi Fitness** *(catatan penting)*:
   - Hanya diperlukan saat pairing awal / mengambil *auth key* bila diminta Notify.
   - Saat menggunakan **Notify for Xiaomi** secara penuh, **tutup paksa / nonaktifkan sementara Mi Fitness** agar koneksi Bluetooth SPP ke jam tidak bentrok.

---

## Cara Build File `.rpk`

### 1. Clone repository & install dependency
```bash
git clone https://github.com/Nurdiansyah-Pratama/NothingAI.git
cd NothingAI
npm install
```

### 2. (Opsional) Buat file `.env` dari `.env.example`
Secara default aplikasi sudah bisa langsung di-build tanpa `.env`. Jika ingin mengubah endpoint atau prompt sistem, salin `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
*(Di Windows PowerShell: `Copy-Item .env.example .env`)*

Contoh isi `.env`:
```env
AI_BASE_URL=https://text.pollinations.ai/
AI_SYSTEM_PROMPT=Jawab singkat jelas maksimal 3 kalimat dalam Bahasa Indonesia tanpa markdown: 
```

### 3. Compile menjadi `.rpk`
```bash
npm run build
```
Script akan menjalankan `scripts/gen-config.js` (membuat `src/config.js`) lalu meng-compile project menjadi file `.rpk` di folder:
```text
dist/com.nothing.ai.debug.1.4.0.rpk
```
Kamu bisa mengganti namanya menjadi `NothingAI.rpk` agar mudah dicari di HP.

---

## Tata Cara Pemasangan ke Xiaomi Watch S4

1. **Kirim file `.rpk` ke HP Android**
   - Pindahkan `dist/com.nothing.ai.debug.1.4.0.rpk` (atau `NothingAI.rpk`) ke folder `Download` di HP kamu (lewat kabel USB / ADB / transfer file).
2. **Pastikan Watch S4 terhubung ke Notify for Xiaomi**
   - Buka **Notify for Xiaomi** di HP Android.
   - Pastikan status di tab **Perangkat** menunjukkan **Tersambung** ke **Xiaomi Watch S4**.
   - *(Jika sebelumnya memakai Mi Fitness, pastikan Mi Fitness tidak berjalan bersamaan di background agar koneksi tidak rebutan.)*
3. **Install file `.rpk` lewat Notify for Xiaomi**
   - Masuk ke menu **Perbarui firmware** (atau lewat tab **Perangkat → Lainnya → Perbarui firmware**).
   - Pilih tombol **Aplikasi pihak ketiga (rpk)**.
   - Buka folder `Download` lalu pilih file **`NothingAI.rpk`**.
   - Setelah muncul keterangan **"File aplikasi valid!"**, tekan tombol **Pasang**.
   - Tunggu progress bar mencapai **100% ("Pembaharuan berhasil")**. Jangan jauhkan jam atau mematikan Bluetooth selama proses.
4. **Jalankan di Xiaomi Watch S4**
   - Buka daftar aplikasi di Xiaomi Watch S4 dan cari **NothingAI**.
   - Tekan **TES NET** untuk memastikan koneksi internet dari jam berfungsi normal, lalu mulai bertanya lewat **KETIK** atau **PROMPT**.

---

## Troubleshooting Singkat

- **Gagal install / koneksi gagal (`E10`):** Pastikan Mi Fitness tidak aktif di background, lalu reconnect jam di Notify for Xiaomi.
- **Error `OFFLINE` di jam:** Pastikan HP tersambung ke internet dan **Notify for Xiaomi** aktif di background (ubah pengaturan baterai Notify ke *Tidak dibatasi / Unrestricted*).
- **Notifikasi HP tidak masuk setelah pakai Notify:** Di Notify for Xiaomi, buka **Features → Setelan → Notifications mode → Hanya notifikasi jam bawaan** dan pastikan izin **Akses Notifikasi** aktif.
- **Tidak ada tombol Mic (Voice-to-Text):** Firmware Xiaomi Watch S4 (Vela 5.4.2) tidak membuka API mikrofon (`@system.record`) untuk aplikasi pihak ketiga `.rpk`.

---

## Lihat Juga

- Versi model **Google Gemini (resmi Gemini Interactions API):** [Nurdiansyah-Pratama/AI-for-smartwatch](https://github.com/Nurdiansyah-Pratama/AI-for-smartwatch)
