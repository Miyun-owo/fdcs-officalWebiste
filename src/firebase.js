// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC6rwKRNWmMEO51enNaOEw7qa0R6zAWgAQ",
  authDomain: "fdcs-officalwebsite.firebaseapp.com",
  projectId: "fdcs-officalwebsite",
  storageBucket: "fdcs-officalwebsite.firebasestorage.app",
  messagingSenderId: "283393791817",
  appId: "1:283393791817:web:192f5033c9d895a9646c98",
  measurementId: "G-2BHW52BJYP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
//export { app, auth };
