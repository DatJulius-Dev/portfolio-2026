import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA4soSw0512yuCykVQKG1N7ajCEoya7OV0",
  authDomain: "my-portfolio-cv-fd415.firebaseapp.com",
  projectId: "my-portfolio-cv-fd415",
  storageBucket: "my-portfolio-cv-fd415.firebasestorage.app",
  messagingSenderId: "45356878725",
  appId: "1:45356878725:web:08e0a3913b4e4ea2ed52ec",
  measurementId: "G-RBP8PYGMXW"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);