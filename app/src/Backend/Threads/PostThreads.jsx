// TestFirebase.js
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig"; // importe ton fichier firebase.js


export const PostThreads = async (title, authorId, url, category, content) => {
  //if (hasRun) return;
  //hasRun = true;
  try {
    const docRef = await addDoc(collection(db, "threads"), {
      title: title,
      authorId: authorId,
      image: url,
      category: category,
      content: content,
      createdAt: new Date(),
    });
    console.log("✅ Document écrit avec ID :", docRef.id);
    alert("Post créer");
  } catch (error) {
    console.error("❌ Erreur de connexion Firebase :", error);
    alert("Échec de la connexion Firebase ❌");
  }
};

// Récupérer les threads
export const getAllThreads = async () => {
  const snapshot = await getDocs(collection(db, "threads"));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};