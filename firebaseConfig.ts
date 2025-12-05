// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCIw4tCPThQ49K5FYLv7T3Yp_ITadPlbbY",
  authDomain: "data-mahasiswa-93ae1.firebaseapp.com",
  projectId: "data-mahasiswa-93ae1",
  storageBucket: "data-mahasiswa-93ae1.firebasestorage.app",
  messagingSenderId: "468529880398",
  appId: "1:468529880398:web:3275a8116509aeb5d3d21f",
  measurementId: "G-D61LTQ7QV7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);