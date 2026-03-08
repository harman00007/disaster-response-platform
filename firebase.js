import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "disasterresponseplatform-42550.firebaseapp.com",
  projectId: "disasterresponseplatform-42550",
  storageBucket: "disasterresponseplatform-42550.firebasestorage.app",
  messagingSenderId: "502024688390",
  appId: "1:502024688390:web:bdd7f8ffdd34eaba8a8487",
  measurementId: "G-1EEYZ0Q0JT"
};

const app = initializeApp(firebaseConfig);