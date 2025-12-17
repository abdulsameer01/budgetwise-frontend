import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

// ================= SIGN UP =================
export const signupUser = async (email, password, username) => {
  // 1️⃣ Create Firebase user
  const res = await createUserWithEmailAndPassword(auth, email, password);

  // 2️⃣ 🔥 SET DISPLAY NAME (THIS FIXES "User" ISSUE)
  await updateProfile(res.user, {
    displayName: username,
  });

  // 3️⃣ Save user profile in Firestore
  await setDoc(doc(db, "users", res.user.uid), {
    username,
    email,
    createdAt: new Date(),
  });

  return res.user;
};

// ================= LOGIN =================
export const loginUser = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// ================= LOGOUT =================
export const logoutUser = () => {
  return signOut(auth);
};
