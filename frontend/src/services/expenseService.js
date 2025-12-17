import { collection, getDocs, query, where } from "firebase/firestore";
import { db, auth } from "./firebase";

export const getUserExpenses = async () => {
  const q = query(
    collection(db, "expenses"),
    where("userId", "==", auth.currentUser.uid)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => doc.data());
};
