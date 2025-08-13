// services/MemoryService.ts
import { addDoc, collection, onSnapshot, query, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export interface MemoryDoc {
  title: string;
  imageUrl: string;
  createdAt: any; // Firestore Timestamp
}

// Save a memory to Firestore
export const saveMemoryToFirestore = async (title: string, imageUrl: string) => {
  try {
     const colRef = collection(db, "memories");
  const docRef = await addDoc(colRef, {
    title,
    imageUrl,
    createdAt: serverTimestamp(), // lets us order properly across clients
  });
  return docRef.id;
  } catch (error) {
    console.error("Error saving memory:", error);
    throw error;
  }
};

// Listen to all memories in real time
export const subscribeToMemories = (callback: (memories: any[]) => void) => {
  const q = query(collection(db, "memories"));

  return onSnapshot(q, (snapshot) => {
    const memories = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(memories);
  });
};
