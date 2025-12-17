import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBXL8bJYuncQmdHTS-E3ztoks7_GnO3byk",
  authDomain: "ai-budgetwise-tracker.firebaseapp.com",
  projectId: "ai-budgetwise-tracker",
  storageBucket: "ai-budgetwise-tracker.firebasestorage.app",
  messagingSenderId: "250874952506",
  appId: "1:250874952506:web:b1a61b4c9ffdd8b9cdae03",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // ✅ ADD THIS
