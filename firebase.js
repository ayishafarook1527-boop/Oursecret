
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

const firebaseConfig = {
  // Replace these with your Firebase Config values
  apiKey: "AIzaSyCaAXbbEzeVGCZTddwKOoPkeksO-uDo7QQ",
  authDomain: "our-secret-7a9e5.firebaseapp.com",
  projectId: "our-secret-7a9e5",
  storageBucket: "our-secret-7a9e5.firebasestorage.app",
  messagingSenderId: "730368734025",
  appId: "1:730368734025:web:0950a5dfd07e13470a2098"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
