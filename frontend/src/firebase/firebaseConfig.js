// firebaseConfig.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKt1nY08Or5xfsy3D1pu3JqRUSgKbj5Gg",
  authDomain: "wana-bdca1.firebaseapp.com",
  projectId: "wana-bdca1",
  storageBucket: "wana-bdca1.appspot.com",
  messagingSenderId: "497661880283",
  appId: "1:497661880283:android:6a996a7fbf71f1d53fe9fe", // Replace with your actual App ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Named exports
export const auth = getAuth(app);
export const db = getFirestore(app);

// Default export
export default firebaseConfig;
