// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-a2_eFXZZoYflULJH-FnzHWvsHP54zPQ",
  authDomain: "codeacademia-2bad3.firebaseapp.com",
  projectId: "codeacademia-2bad3",
  storageBucket: "codeacademia-2bad3.firebasestorage.app",
  messagingSenderId: "594059679758",
  appId: "1:594059679758:web:ac66a94968aa693cf2c45f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db}