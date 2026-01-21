// Import functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDTafNKBYVKqHPXxKN73w4zoW2Yfe3K4ic",
    authDomain: "examenprogramacion-a6ae2.firebaseapp.com",
    projectId: "examenprogramacion-a6ae2",
    storageBucket: "examenprogramacion-a6ae2.firebasestorage.app",
    messagingSenderId: "113735386597",
    appId: "1:113735386597:web:ba9e5f5c5e26d56ec71b0c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services and export them
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
