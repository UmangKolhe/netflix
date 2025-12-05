// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBiNrpb1kw9XZQwtUJcQoWsDBSVNa-pzt4",
  authDomain: "netflixgpt-c2702.firebaseapp.com",
  projectId: "netflixgpt-c2702",
  storageBucket: "netflixgpt-c2702.firebasestorage.app",
  messagingSenderId: "1021724667696",
  appId: "1:1021724667696:web:68aeb39517afdc36a3a2f5",
  measurementId: "G-L27T5K2S44"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();