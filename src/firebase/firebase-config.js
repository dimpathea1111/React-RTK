// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDNZHoCt6VUUAWLkp_FWEbk0MILvtqs3eE",
  authDomain: "react-firebase-affternoon.firebaseapp.com",
  projectId: "react-firebase-affternoon",
  storageBucket: "react-firebase-affternoon.firebasestorage.app",
  messagingSenderId: "113277607468",
  appId: "1:113277607468:web:64e41a83545f7af72a3b89",
  measurementId: "G-E27EL2HNXV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);