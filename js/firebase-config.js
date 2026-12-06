// ============================================================================
// Firebase Configuration for Baklae English Cloud Sync (Free Spark Plan)
// ============================================================================
// วิธีเปิดใช้งานซิงก์ข้ามเครื่องแบบถาวร (ทำครั้งเดียว ~5 นาที):
// 1. เข้า https://console.firebase.google.com -> Add project (เช่น baklae-english)
// 2. เปิด Build -> Authentication -> Sign-in method -> เปิด Google
//    และเพิ่มโดเมนเว็บของคุณใน Authentication -> Settings -> Authorized domains
// 3. เปิด Build -> Firestore Database -> Create database (โซน asia-southeast1)
//    แล้วตั้ง Rules เป็น:
//      rules_version = '2';
//      service cloud.firestore {
//        match /databases/{database}/documents {
//          match /users/{userId} {
//            allow read, write: if request.auth != null && request.auth.uid == userId;
//          }
//        }
//      }
// 4. ไปที่ Project Settings -> Your apps -> Web (</>) แล้วนำค่า firebaseConfig มาวางด้านล่าง
//    (ตราบใดที่ยังไม่ได้ใส่ค่า แอปจะทำงานแบบเก็บในเครื่องแยกตามบัญชีได้ปกติ 100%)
// ============================================================================
window.BAKLAE_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
