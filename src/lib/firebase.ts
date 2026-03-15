import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDLI8aQXlnDEFph5TLi50juCxQJEz9bW0g",
  authDomain: "big-gym-ac70d.firebaseapp.com",
  projectId: "big-gym-ac70d",
  storageBucket: "big-gym-ac70d.firebasestorage.app",
  messagingSenderId: "261663287591",
  appId: "1:261663287591:web:94e4d48a957d4dd3206102",
  measurementId: "G-M4VB7MV8MV"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export default app;
