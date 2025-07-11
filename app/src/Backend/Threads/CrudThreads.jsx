// TestFirebase.js
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  getDocs,
  getDoc,
  doc,
  deleteDoc,
  addDoc,
  updateDoc,
  limit  // Ajout de l'import limit
} from "firebase/firestore";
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

// 📝 Modifier un thread (title, content, etc.)
export const updateThread = async (threadId, data) => {
  try {
    const threadRef = doc(db, "threads", threadId);
    await updateDoc(threadRef, {
      ...data,
      updatedAt: new Date()
    });
    console.log(`✅ Thread ${threadId} mis à jour`);
  } catch (err) {
    console.error("❌ Erreur lors de la mise à jour :", err);
    throw err;
  }
};

// 🧨 Supprimer un thread + ses commentaires
export const deleteThread = async (threadId) => {
  try {
    //await deleteRepliesOfThread(threadId);
    await deleteDoc(doc(db, "threads", threadId));
    console.log(`✅ Thread ${threadId} supprimé.`);
  } catch (err) {
    console.error("❌ Erreur de suppression du thread :", err);
    throw err;
  }
};

// 🔄 Récupérer tous les threads
export const GetThreads = async (
  userId = "null",
  Filtre = "desc",
  category,
  search = "",
  threadsLimit = null,
  threadId = null 
) => {
  try {
    // ✅ 1. Si un ID est fourni → on récupère le thread unique
    if (threadId) {
      const docRef = doc(db, "threads", threadId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return [{ id: docSnap.id, ...docSnap.data() }];
      } else {
        console.warn("⚠️ Aucun thread trouvé avec cet ID :", threadId);
        return []; 
      }
    }

    // ✅ 2. Sinon → récupérer plusieurs threads
    const constraints = [];

    if (category !== "null") {
      console.log(category)
      constraints.push(where("category", "==", category))
    }

    if (userId !== "null") {
      constraints.push(where("authorId", "==", userId));
    }

    constraints.push(orderBy("createdAt", Filtre));

    let q = query(collection(db, "threads"), ...constraints);

    if (threadsLimit && typeof threadsLimit === "number" && threadsLimit > 0 && search == "") {
      q = query(q, limit(threadsLimit));
    }

    const snapshot = await getDocs(q);

    const result = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    if (search !== "") {
      const searchLower = search.toLowerCase();
      const filtres = result.filter(item =>
        item.title.toLowerCase().includes(searchLower)
      );
      return filtres;
    } else {
      return result
    }

  } catch (err) {
    console.error("❌ Erreur de lecture Firestore :", err);
    throw err;
  }
};

