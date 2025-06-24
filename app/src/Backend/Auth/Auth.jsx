// src/api/auth.js
import { auth, provider } from "../../Config/firebaseConfig"; 
import { signInWithPopup, signOut } from "firebase/auth";

export const login = async () => {
  const result = await signInWithPopup(auth, provider);
  return result.user;
};

export const logout = async () => {
  await signOut(auth);
};

export const onAuthChange = (callback) => {
  return auth.onAuthStateChanged(callback);
};
