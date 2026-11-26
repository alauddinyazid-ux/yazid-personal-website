const crypto = require("crypto");

function sign(value) {
  return crypto.createHmac("sha256", process.env.SESSION_SECRET).update(value).digest("hex");
}
function makeToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 24 * 60 * 60 * 1000 })).toString("base64url");
  return payload + "." + sign(payload);
}
function isAuthed(req) {
  if (!process.env.SESSION_SECRET || !process.env.ADMIN_PASSWORD) return false;
  const cookie = req.headers.cookie || "";
  const match = cookie.match(/(?:^|;\s*)yazid_admin=([^;]+)/);
  if (!match) return false;
  const parts = decodeURIComponent(match[1]).split(".");
  if (parts.length !== 2) return false;
  const expected = sign(parts[0]);
  const a = Buffer.from(parts[1]);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const payload = JSON.parse(Buffer.from(parts[0], "base64url").toString());
    return payload.exp > Date.now();
  } catch { return false; }
}
function setCookie(res, token) {
  res.setHeader("Set-Cookie", `yazid_admin=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400`);
}
function clearCookie(res) {
  res.setHeader("Set-Cookie", "yazid_admin=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0");
}
module.exports = { makeToken, isAuthed, setCookie, clearCookie };
