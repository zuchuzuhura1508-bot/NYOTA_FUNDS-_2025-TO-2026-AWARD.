// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCrG2oPJ7zbEja7__rEhWGjZ0PCsfPKMrk",
  authDomain: "nyota-funds.firebaseapp.com",
  databaseURL: "https://nyota-funds-default-rtdb.firebaseio.com/",
  projectId: "nyota-funds",
  storageBucket: "nyota-funds.appspot.com",
  messagingSenderId: "468401266554",
  appId: "1:468401266554:web:c055fd0ef68ea8789340c3",
  measurementId: "G-QG1VPEY29B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);