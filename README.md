# SAHARA Invitation

Frontend aplikasi undangan digital Islami & adat Nusantara berbasis React + Vite + Firebase.

## Fitur yang tersedia
- Registrasi, login, logout, profil pengguna (Firebase Authentication).
- Katalog template dan kategori.
- Form pembuatan undangan, penyimpanan draft ke Firestore.
- Halaman undangan publik dengan slug, countdown, detail acara, Maps, RSVP, ucapan.
- Dashboard pelanggan: undangan, status, edit data, publish/unpublish.
- Daftar tamu: tambah dan hapus tamu.
- Pemesanan paket dan status pembayaran manual.
- Dashboard admin: ringkasan, kelola pesanan/status, kelola template.
- Upload foto cover ke Firebase Storage.
- Rules Firestore dan Storage sebagai titik awal keamanan.

## Persiapan Firebase
1. Buat project di https://console.firebase.google.com
2. Tambahkan aplikasi Web, salin konfigurasi Firebase.
3. Aktifkan Authentication > Sign-in method > Email/Password.
4. Buat Cloud Firestore Database.
5. Aktifkan Storage.
6. Salin `.env.example` menjadi `.env`, lalu isi semua nilai `VITE_FIREBASE_*`.
7. Tempel isi `firestore.rules` ke Firestore Database > Rules dan `storage.rules` ke Storage > Rules.
8. Buat akun pertama melalui halaman Registrasi.
9. Untuk menjadikannya admin: buka Firestore > collection `users` > dokumen dengan ID UID akun tersebut > ubah field `role` menjadi `superadmin`. Jangan pernah memberi role admin dari frontend publik.
10. Buat template awal melalui dashboard admin (atau gunakan data contoh yang muncul ketika koleksi template kosong).

## Menjalankan lokal
```bash
npm install
npm run dev
```
Buka alamat lokal yang ditampilkan Vite.

## Build dan deploy
```bash
npm run build
```
Deploy folder `dist` ke Firebase Hosting, Vercel, Netlify, atau hosting statis lain. Untuk Firebase Hosting:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# public directory: dist; configure as single-page app: Yes
npm run build
firebase deploy
```
Tambahkan domain deploy ke Authentication > Settings > Authorized domains.

## Struktur data
- `users/{uid}`: name, email, role (`customer`, `admin`, `superadmin`).
- `templates/{templateId}`: name, category, description, price, accent, active.
- `orders/{orderId}`: userId, invitationId, packageName, amount, paymentMethod, paymentStatus, status.
- `invitations/{invitationId}`: userId, slug, templateId, coupleName, partnerOne, partnerTwo, eventDate, akadTime, receptionTime, venue, address, mapsUrl, quote, coverUrl, story, published, createdAt.
- Subcollection `rsvps`, `wishes`, `guests`.

## Catatan penting sebelum produksi
- Payment gateway belum terhubung. Status pembayaran saat ini diverifikasi admin secara manual. Integrasi Midtrans/Xendit memerlukan backend/server-side webhook, jangan simpan secret key di frontend.
- Pengiriman WhatsApp otomatis memerlukan WhatsApp Business Platform/provider dan backend.
- Untuk mencegah spam, tambahkan App Check, Firebase Auth, rate limiting melalui backend/Cloud Functions, validasi data dan moderasi ucapan.
- Rules di atas adalah baseline. Uji rules dengan Firebase Emulator dan sesuaikan sebelum menerima data pelanggan sungguhan.
- Role admin hanya boleh diberikan melalui Firebase Console atau backend tepercaya.
- Nomor rekening/QRIS, domain kustom, invoice pajak, dan pengembalian dana perlu kebijakan operasional tersendiri.
