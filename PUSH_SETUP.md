# คู่มือเปิดใช้แจ้งเตือน Push Notification จริง (v198)

โครงโค้ดวางไว้ครบแล้วใน `firebase-messaging-sw.js`, `workers/push-cron-worker.js`, `workers/push-wrangler.jsonc`, และ `firestore.rules` (collection `/push_tokens/{uid}`)

## ขั้นตอนเปิดใช้งานเมื่อพร้อม
1. **Firebase Console → Project Settings → Cloud Messaging**
   - กด **Generate key pair** ตรง *Web Push certificates* เพื่อรับ **VAPID Public Key**
2. **Firebase Console → Project Settings → Service accounts**
   - กด **Generate new private key** เพื่อดาวน์โหลดไฟล์ JSON ของ Service Account *(ห้ามอัปโหลดขึ้น GitHub เด็ดขาด)*
3. **Deploy Cloudflare Worker Cron:**
   ```powershell
   cd workers
   npx wrangler secret put FIREBASE_SERVICE_ACCOUNT_JSON -c push-wrangler.jsonc
   npx wrangler deploy -c push-wrangler.jsonc
   ```
   *(วางเนื้อหาไฟล์ JSON ของ Service Account ตอน Wrangler ถาม)*
4. **Deploy Firestore Rules (รวมทั้ง `/feedback` และ `/push_tokens`):**
   ```powershell
   npx firebase-tools deploy --only firestore:rules
   ```
