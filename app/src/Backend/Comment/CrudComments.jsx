import { collection, collectionGroup, addDoc, getDocs, doc, deleteDoc, updateDoc, query, orderBy, where } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig";

// 🔄 Lire les commentaires d'un thread
export const getComments = async (
  threadId = "null", 
  Filtre = "desc",
  userId = "null"
) => {
  try {
    const constraints = [];
    let q;

    constraints.push(orderBy("createdAt", Filtre));
    if (userId !== "null") {
      constraints.push(where("authorId", "==", userId));
      q = query(collectionGroup(db, "comments"), ...constraints);
    } else {
      q = query(collection(db, "threads", threadId, "comments"), ...constraints);
    }
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error("❌ Erreur getComments :", err);
    throw err;
  }
};

// ✅ Ajouter un commentaire
export const addComment = async (threadId, comment) => {
  try {
    await addDoc(collection(db, "threads", threadId, "comments"), {
      ...comment,
      createdAt: new Date(),
      parentId: comment.parentId || null
    });
  } catch (err) {
    console.error("❌ Erreur addComment :", err);
    throw err;
  }
};


// ✏️ Modifier un commentaire
export const updateComment = async (threadId, commentId, newData) => {
  try {
    await updateDoc(doc(db, "threads", threadId, "comments", commentId), newData);
  } catch (err) {
    console.error("❌ Erreur updateComment :", err);
    throw err;
  }
};

// ❌ Supprimer un commentaire
export const deleteComment = async (threadId, commentId) => {
  try {
    await deleteDoc(doc(db, "threads", threadId, "comments", commentId));
  } catch (err) {
    console.error("❌ Erreur deleteComment :", err);
    throw err;
  }
};
