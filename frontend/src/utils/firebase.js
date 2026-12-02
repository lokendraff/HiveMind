// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "hivemind-90f1d.firebaseapp.com",
  projectId: "hivemind-90f1d",
  storageBucket: "hivemind-90f1d.firebasestorage.app",
  messagingSenderId: "162924019705",
  appId: "1:162924019705:web:c1fa4eae72e1a7f29e8728"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)
export const auth=getAuth(app)
export const googleProvider=new GoogleAuthProvider()