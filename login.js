const { makeToken, setCookie } = require("./_auth");
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) return res.status(503).json({ error: "Admin belum dikonfigurasi" });
  const password = req.body && req.body.password;
  if (typeof password !== "string" || password.length > 200 || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Password salah" });
  }
  setCookie(res, makeToken());
  return res.status(200).json({ ok: true });
};
