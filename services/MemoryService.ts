// services/MemoryService.ts
import { addDoc, collection, onSnapshot, query } from "firebase/firestore";
import { db } from "../firebase";

// Save a memory to Firestore
export const saveMemoryToFirestore = async (title: string, imageUrl: string) => {
  try {
    const docRef = await addDoc(collection(db, "memories"), {
      title,
      imageUrl,
      createdAt: new Date()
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
