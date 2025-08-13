import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

// Replace the following with your app's Firebase project configuration
// See: https://support.google.com/firebase/answer/7015592
const firebaseConfig = {
  apiKey: "AIzaSyCSagjovERZbUHo8N41hH_3P3ia_fAzWM0",
  authDomain: "dv300-class-activities.firebaseapp.com",
  projectId: "dv300-class-activities",
  storageBucket: "dv300-class-activities.appspot.com",
  messagingSenderId: "788431326606",
  appId: "1:788431326606:web:c98125033b288ed7d428df"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore, Cloud Storage and get a reference to the service
export const storage = getStorage(app); // var is for our bucket storage
export const db = getFirestore(app); // var is for our firestore database