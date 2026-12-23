/**
 * Cloudflare Worker Cron: Baklae Daily Study Push Reminders (FCM HTTP v1)
 * Runs every 15 minutes (cron schedule in push-wrangler.jsonc).
 *
 * Required Wrangler Secrets:
 *   wrangler secret put FIREBASE_SERVICE_ACCOUNT_JSON -c push-wrangler.jsonc
 *
 * Firestore doc read per user:
 *   /push_tokens/{uid} -> { token, reminderTime: "20:00", tzOffsetMin: 420, enabled: true, lastSentDate: "2026-12-22" }
 */

const FIREBASE_PROJECT_ID = "englishthai-49e35";

function b64url(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : new Uint8Array(input);
  let str = "";
  for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToArrayBuffer(pem) {
  const clean = pem.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s+/g, "");
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}

async function getGoogleAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  }));
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToArrayBuffer(sa.private_key),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(`${header}.${claim}`));
  const jwt = `${header}.${claim}.${b64url(sig)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${encodeURIComponent(jwt)}`
  });
  const json = await res.json();
  if (!res.ok || !json.access_token) throw new Error("OAuth token failed");
  return json.access_token;
}

function localTimeParts(nowMs, tzOffsetMin) {
  const local = new Date(nowMs + tzOffsetMin * 60000);
  const y = local.getUTCFullYear();
  const mo = String(local.getUTCMonth() + 1).padStart(2, "0");
  const d = String(local.getUTCDate()).padStart(2, "0");
  return {
    dateKey: `${y}-${mo}-${d}`,
    hh: local.getUTCHours(),
    mm: local.getUTCMinutes()
  };
}

function isWithinWindow(reminderTime, curHh, curMm) {
  const [rh, rm] = String(reminderTime || "20:00").split(":").map((x) => parseInt(x, 10));
  if (isNaN(rh) || isNaN(rm)) return false;
  const target = rh * 60 + rm;
  const cur = curHh * 60 + curMm;
  const diff = (cur - target + 1440) % 1440;
  return diff >= 0 && diff < 15;
}

async function sendFcm(accessToken, projectId, token) {
  const url = `https://fcm.googleapis.com/v1/projects/${projectId}/messages:send`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: {
        token,
        notification: {
          title: "ได้เวลาฝึกอังกฤษ 10 นาทีกับบักแหล่แล้ว!",
          body: "เข้ามาเก็บแผนเรียนวันนี้และรักษาไฟต่อเนื่องกันครับ"
        },
        webpush: {
          fcm_options: { link: "https://mratommic.github.io/Game_English/" }
        }
      }
    })
  });
  return res.ok;
}

export default {
  async fetch() {
    return Response.json({ ok: true, service: "baklae-push-cron", schedule: "*/15 * * * *" });
  },

  async scheduled(_event, env) {
    if (!env.FIREBASE_SERVICE_ACCOUNT_JSON) return;
    const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT_JSON);
    const projectId = sa.project_id || FIREBASE_PROJECT_ID;
    const accessToken = await getGoogleAccessToken(sa);
    const nowMs = Date.now();

    const listUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/push_tokens?pageSize=200`;
    const listRes = await fetch(listUrl, { headers: { Authorization: `Bearer ${accessToken}` } });
    if (!listRes.ok) return;
    const data = await listRes.json();
    const docs = Array.isArray(data.documents) ? data.documents : [];

    for (const doc of docs) {
      const f = doc.fields || {};
      const enabled = f.enabled && f.enabled.booleanValue;
      const token = f.token && f.token.stringValue;
      if (!enabled || !token) continue;
      const reminderTime = (f.reminderTime && f.reminderTime.stringValue) || "20:00";
      const tzOffsetMin = Number((f.tzOffsetMin && f.tzOffsetMin.integerValue) || 420);
      const lastSentDate = (f.lastSentDate && f.lastSentDate.stringValue) || "";
      const local = localTimeParts(nowMs, tzOffsetMin);

      if (lastSentDate === local.dateKey) continue;
      if (!isWithinWindow(reminderTime, local.hh, local.mm)) continue;

      const sent = await sendFcm(accessToken, projectId, token);
      if (sent) {
        const patchUrl = `https://firestore.googleapis.com/v1/${doc.name}?updateMask.fieldPaths=lastSentDate`;
        await fetch(patchUrl, {
          method: "PATCH",
          headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
          body: JSON.stringify({ fields: { lastSentDate: { stringValue: local.dateKey } } })
        });
      }
    }
  }
};
