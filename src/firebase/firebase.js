// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDiph9k_o5UnBmePKQoeBF7ujvaiipu1kc",
  authDomain: "chatter-df423.firebaseapp.com",
  projectId: "chatter-df423",
  storageBucket: "chatter-df423.firebasestorage.app",
  messagingSenderId: "880078575724",
  appId: "1:880078575724:web:88593401f7859fa0722049",
  measurementId: "G-F43TYF5SST"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);