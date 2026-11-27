YAZID PERSONAL WEBSITE V3

ISI PROJECT
- index.html: website utama, mempertahankan desain V2.
- api/admin/login.js, session.js, logout.js: autentikasi admin dengan cookie HttpOnly.
- api/content.js: membaca/menyimpan teks, lagu, dan daftar foto.
- api/upload.js: upload file melalui Vercel Blob.
- api/_auth.js: pembuatan dan pemeriksaan sesi.

PENTING: jangan masukkan password ke index.html atau file JavaScript.

PERSIAPAN DI VERCEL
1. Di Vercel, buka project yazid-personal-website.
2. Buka Storage, buat Blob Store, lalu hubungkan ke project. Vercel akan menambahkan BLOB_READ_WRITE_TOKEN.
3. Buka Settings > Environment Variables.
4. Tambahkan ADMIN_PASSWORD dengan password baru yang panjang dan hanya kamu yang tahu. Jangan gunakan password yang pernah ditulis di chat.
5. Tambahkan SESSION_SECRET berupa string acak panjang (minimal 32 karakter). Buat berbeda dari ADMIN_PASSWORD.
6. Simpan variabel untuk Production (dan Preview jika diperlukan), lalu Redeploy project.

DEPLOY
Unggah isi folder project ini ke root repository GitHub yang sama (index.html menggantikan file lama; folder api/ dan package.json ikut diunggah). Jangan mengunggah file rahasia atau .env.

CATATAN
- Password tidak di-hardcode di website; login diverifikasi oleh server.
- Cookie sesi memakai HttpOnly, Secure, SameSite=Lax dan kedaluwarsa 8 jam.
- Penyimpanan foto/lagu menggunakan Vercel Blob; perlu Blob Store terhubung dan token aktif.
- AI Terminal tetap demo sampai endpoint AI dan API key server-side ditambahkan secara terpisah.
