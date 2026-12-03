// Import the functions you need from the SDKs you need
import { FirebaseApp, initializeApp } from "firebase/app";
import { Analytics, getAnalytics } from "firebase/analytics";
import { Auth, getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCrX88GktR40tQht7Ixlz4mu2zg0lKEAq4",
  authDomain: "gokisti-a0132.firebaseapp.com",
  projectId: "gokisti-a0132",
  storageBucket: "gokisti-a0132.firebasestorage.app",
  messagingSenderId: "81460978513",
  appId: "1:81460978513:web:314a0c43be525c57422970",
  measurementId: "G-G5DSGRGCR8",
};

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);
const analytics: Analytics = getAnalytics(app);
export const auth: Auth = getAuth(app);
