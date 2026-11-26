# Yazid Personal Website V2 — Vercel

## Yang sudah disiapkan
- Website statis HTML/CSS/JS.
- API AI server-side memakai OpenAI Responses API. API key tidak dikirim ke browser.
- Login admin server-side dengan cookie HttpOnly, Secure, SameSite=Lax.
- Penyimpanan teks perkenalan/game di Upstash Redis.
- Music player: pilih file audio dari perangkat.
- Galeri foto saat ini masih bersifat lokal di browser; belum disimpan permanen ke cloud.

## Yang harus disiapkan sebelum deploy
1. Buat project Vercel dan import folder/repository ini.
2. Buat database Redis di Upstash, lalu ambil REST URL dan REST Token.
3. Buat API key OpenAI dari dashboard OpenAI.
4. Di Vercel > Project > Settings > Environment Variables, tambahkan:
   - `OPENAI_API_KEY`
   - `OPENAI_MODEL` (opsional; default `gpt-5.5`)
   - `ADMIN_PASSWORD` (password admin yang kuat dan unik)
   - `SESSION_SECRET` (string acak panjang minimal 32 karakter)
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
5. Redeploy setelah environment variables ditambahkan.

## Penting
- Jangan kirim API key, password admin, atau SESSION_SECRET ke chat atau masukkan ke file HTML.
- OpenAI API dan layanan database mungkin memerlukan akun, batas penggunaan, atau billing tersendiri.
- Jangan gunakan password yang sama dengan akun pribadi lain.
- AI baru berfungsi setelah `OPENAI_API_KEY` valid dan model yang dipilih tersedia untuk akun API.
- Admin login dan penyimpanan teks online baru aktif setelah semua environment variables di atas dipasang.
- Foto galeri dan file lagu yang dipilih tidak otomatis terunggah ke cloud.
