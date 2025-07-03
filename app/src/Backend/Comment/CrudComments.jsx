import { collection, collectionGroup, addDoc, getDocs, doc, deleteDoc, updateDoc, query, orderBy, where } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig";

// 🔄 Lire les commentaires
export const getComments = async (
  threadId = null, 
  Filtre = "desc",
  userId = null,
  commentThreadList = null
) => {
  try {
    const constraints = [orderBy("createdAt", Filtre)];
    let q;

    if (commentThreadList) {
      q = query(collection(db, "threads", commentThreadList, "comments"), ...constraints);
    } else if (userId && userId !== "null") {
      constraints.push(where("authorId", "==", userId));
      q = query(collectionGroup(db, "comments"), ...constraints);
    } else if (threadId) {
      q = query(collection(db, "threads", threadId, "comments"), ...constraints);
    } else {
      throw new Error("Aucun identifiant valide fourni pour récupérer les commentaires.");
    }
    const snapshot = await getDocs(q);
    console.log("Donnée-", snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));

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
      parentId: comment.parentId || null,
      threadId: threadId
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

{/*import { collection, collectionGroup, addDoc, getDocs, doc, deleteDoc, updateDoc, query, orderBy, where } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig";

// 🔄 Lire les commentaires d'un thread
export const getComments = async (

) => {
  try {
    const constraints = [orderBy("createdAt", Filtre)];
    let q;

    if (commentThreadList) {
      q = query(collection(db, "threads", commentThreadList, "comments"), ...constraints);
    } else if (userId) {
      constraints.push(where("authorId", "==", userId));
      q = query(collectionGroup(db, "comments"), ...constraints);
    } else if (threadId) {
      q = query(collection(db, "threads", threadId, "comments"), ...constraints);
    } else {
      throw new Error("Aucun identifiant valide fourni pour récupérer les commentaires.");
    }
    console.log("Valeur-" + commentThreadList)
    const snapshot = await getDocs(q);
    console.log("Donnée-" + JSON.stringify(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })), null, 2));

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (err) {
    console.error("❌ Erreur getComments :", err);
    throw err;
  }
};*/}
