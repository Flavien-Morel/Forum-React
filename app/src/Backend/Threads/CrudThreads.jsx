// TestFirebase.js
import { collection, addDoc, getDocs, orderBy, query} from "firebase/firestore";
import { db } from "../../Config/firebaseConfig"; // importe ton fichier firebase.js


export const CreateThreads = async (title, authorId, authorName, url, category, content) => {
  try {
    const docRef = await addDoc(collection(db, "threads"), {
      title: title,
      authorId: authorId,
      authorName: authorName,
      image: url,
      category: category,
      content: content,
      createdAt: new Date(),
    });
    alert("Post créer");
  } catch (error) {
    console.error("❌ Erreur de connexion Firebase :", error);
    alert("Échec de la connexion Firebase ❌");
  }
};

// 🔄 Récupérer tous les threads (option : tri par date)
export const GetThreads = async (Filtre = "desc") => {
  try {
    const threadsRef = collection(db, "threads");
    const q = query(threadsRef, orderBy("createdAt", Filtre)); // tri du plus récent au plus ancien
    const snapshot = await getDocs(q);

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (err) {
    console.error("❌ Erreur de lecture Firestore :", err);
    throw err;
  }
};
