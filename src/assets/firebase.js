import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = { //Firebase Configuration
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_AUTH",
  projectId: "YOUR_ID",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);