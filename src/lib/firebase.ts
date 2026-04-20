import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Ini amunisi yang lo dapetin dari Firebase Console tadi
const firebaseConfig = {
  apiKey: "AIzaSyAgyJemPGxfyFJqJHgVbXc_J3y2eeyg3ao",
  authDomain: "i-finance-30326.firebaseapp.com",
  projectId: "i-finance-30326",
  storageBucket: "i-finance-30326.firebasestorage.app",
  messagingSenderId: "1083688643104",
  appId: "1:1083688643104:web:733e7e9bc844af94896a45"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

// Export biar bisa dipake di file lain (DataAwal, Login, dll)
export const db = getFirestore(app);
export const auth = getAuth(app);