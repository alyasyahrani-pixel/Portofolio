# Portfolio Nur Alya Syahrani (React + Vite)

## Menjalankan di VS Code
1. Pasang Node.js (versi 18+) dari nodejs.org.
2. Ekstrak zip, lalu buka foldernya di VS Code (File > Open Folder).
3. Buka terminal (Ctrl + `) dan jalankan:
   npm install
   npm run dev
4. Buka alamat yang muncul (biasanya http://localhost:5173).

Build produksi: `npm run build` (hasil di folder `dist`, bisa di-hosting di Netlify/Vercel/GitHub Pages).

## Mengelola konten
Klik ikon pensil di navbar untuk Edit Portfolio (foto, CV PDF, about, pengalaman, pendidikan, kontak). Project dikelola langsung di bagian Projects.
Semua data tersimpan di browser (localStorage + IndexedDB) pada perangkat itu saja dan tidak tersinkron ke perangkat lain.
