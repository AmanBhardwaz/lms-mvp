import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAwyX-HO5QkwL338b7Z8qDEyiyWpnv6OA4",
  authDomain: "lms-mvp-a56dd.firebaseapp.com",
  projectId: "lms-mvp-a56dd",
  storageBucket: "lms-mvp-a56dd.firebasestorage.app",
  messagingSenderId: "503382960410",
  appId: "1:503382960410:web:a9687dafb82e51770864a3",
};

const app = initializeApp(firebaseConfig);

// 🔐 Auth & DB (THIS IS WHAT WE NEED)
export const auth = getAuth(app);
export const db = getFirestore(app);
