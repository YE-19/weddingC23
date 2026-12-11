import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCkNd26qA9uuvHZgl_NAcHjXuWaZqOLU0",
  authDomain: "weddingc23.firebaseapp.com",
  projectId: "weddingc23",
  storageBucket: "weddingc23.firebasestorage.app",
  messagingSenderId: "935891632084",
  appId: "1:935891632084:web:600e1120284c2d03e5a041",
  measurementId: "G-XE8FYNFFZ1"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let analytics = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch(() => {});
}

export { analytics, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp };
export default app;
