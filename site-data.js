const { isAuthed } = require("./_auth");
const KEY = "yazid:personal-site:data";

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("Database belum dikonfigurasi");
  const r = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(command)
  });
  if (!r.ok) throw new Error("Database request failed");
  return r.json();
}
module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") {
      const result = await redis(["GET", KEY]);
      return res.status(200).json({ data: result.result ? JSON.parse(result.result) : null });
    }
    if (req.method === "PUT") {
      if (!isAuthed(req)) return res.status(401).json({ error: "Unauthorized" });
      const { title, desc, game } = req.body || {};
      const data = {
        title: String(title || "").slice(0, 100),
        desc: String(desc || "").slice(0, 1200),
        game: String(game || "").slice(0, 80)
      };
      await redis(["SET", KEY, JSON.stringify(data)]);
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    return res.status(503).json({ error: e.message || "Service unavailable" });
  }
};
