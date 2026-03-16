// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA5SxuMSdX89qdnJ5Rw0lYIvoxnFhqpd5c",
  authDomain: "fir-238e1.firebaseapp.com",
  projectId: "fir-238e1",
  storageBucket: "fir-238e1.firebasestorage.app",
  messagingSenderId: "437796740339",
  appId: "1:437796740339:web:556e0f3cc38606d0c4eb86",
  measurementId: "G-C9WD2PLMB0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const provider = new GoogleAuthProvider();
const auth = getAuth();

export {auth, provider}