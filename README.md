# Todo List App

Todo List berpenampilan modern dengan React + TypeScript + Vite. Seluruh data disimpan di `localStorage`, jadi todo akan tetap tersedia meski halaman di-refresh atau browser ditutup.

## Tech Stack

- React (Functional Component & Hooks)
- TypeScript
- Vite
- CSS (Vanilla)
- Web Storage API (localStorage)

## Menjalankan proyek

```bash
npm install
npm run dev
```

## Fitur utama

- Menampilkan daftar todo lengkap dengan status aktif/selesai.
- Menambahkan todo baru melalui form.
- Toggle todo selesai/belum selesai.
- Menghapus todo yang tidak lagi dibutuhkan.
- Statistik ringkas (Aktif, Selesai, Total) untuk memantau progres.

## Alur kerja aplikasi

1. **Inisialisasi data**
   - Saat komponen `App` di-mount, aplikasi membaca item dengan key `todo-list-app:data` dari `localStorage`.
   - Jika data valid, daftar todo dimuat ke state React (`todos`).

2. **State & penyimpanan**
   - `todos` menyimpan daftar tugas, sementara `draft` menyimpan teks input pengguna.
   - Setiap perubahan pada `todos` akan langsung disinkronkan kembali ke `localStorage` melalui `useEffect`.

3. **Menambah todo**
   - Submit form (`handleSubmit`) membuat objek todo baru (ID unik + timestamp) dan menambahkannya ke awal daftar.
   - Input otomatis dikosongkan setelah berhasil.

4. **Menandai selesai**
   - Checkbox pada setiap item memanggil `toggleTodo`, yang membalik nilai `done` untuk todo yang dipilih.
   - Todo yang selesai otomatis diberi garis coret dan warna teks lebih redup.

5. **Menghapus todo**
   - Tombol ✕ memanggil `deleteTodo`, menghapus item berdasarkan ID-nya.

6. **Statistik**
   - Menggunakan `useMemo` untuk menghitung jumlah aktif, selesai, dan total tanpa perhitungan ulang yang tidak perlu.

## Struktur penting

- `src/App.tsx` – Logika utama React, state management, dan rendering UI.
- `src/App.css` – Styling panel todo, typography, checkbox custom, dan responsivitas.
- `src/index.css` – Pengaturan global (font, background gradient, reset layout).

## Pengembangan lanjutan

Beberapa ide improvisasi:

1. Tambahkan filter (All / Active / Done).
2. Sorting berdasarkan tanggal dibuat atau prioritas.
3. Gunakan service worker agar bisa bekerja offline sepenuhnya.
4. Integrasikan backend bila ingin sinkron antar perangkat.