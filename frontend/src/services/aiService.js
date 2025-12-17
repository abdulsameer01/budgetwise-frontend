import { auth } from "./firebase";

export const getFullAIInsights = async (months = 6) => {
  if (!auth.currentUser) {
    throw new Error("User not authenticated");
  }

  const response = await fetch(
    "http://localhost:5001/api/analyze/full-insights",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firebase_uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        months,
      }),
    }
  );

  return await response.json();
};
