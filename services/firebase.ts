import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User
} from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  doc, 
  deleteDoc, 
  serverTimestamp,
  orderBy,
  Timestamp
} from "firebase/firestore";

// Import the configuration from the dedicated config file
import { firebaseConfig } from './firebaseConfig';

// Initialize Firebase with the user-provided configuration
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// Auth functions
const signInWithGoogle = () => signInWithPopup(auth, provider);
const signOut = () => firebaseSignOut(auth);

// Firestore constants
const LINKS_COLLECTION = 'links';

export {
  auth,
  db,
  signInWithGoogle,
  signOut,
  onAuthStateChanged,
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  doc,
  deleteDoc,
  serverTimestamp,
  orderBy,
  LINKS_COLLECTION,
  Timestamp,
};
export type { User };
