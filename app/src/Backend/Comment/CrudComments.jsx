import { useState } from "react"
import { collection, collectionGroup, addDoc, getDocs, doc, deleteDoc, updateDoc, query, orderBy, where } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig";
import { GetThreads } from "../Threads/CrudThreads";

// 🔄 Lire les commentaires
export const getComments = async (
  threadId = null, 
  Filtre = "desc",
  category = "null",
  userId = null,
  commentThreadList = null
) => {
  try {
    const constraints = [orderBy("createdAt", Filtre)];
    let q;

    //console.log("Params getComments:", { threadId, userId, category, commentThreadList });

    if (userId && userId !== "null") {
      constraints.push(where("authorId", "==", userId));

      if (category !== "null") {
        const threads = await GetThreads("null", "desc", category);
        //if (!threads || threads.length === 0) return [];

        const threadIds = threads.map(t => t.id).filter(Boolean);
        console.log(threadIds)
        const chunks = [];
        for (let i = 0; i < threadIds.length; i += 10) {
          chunks.push(threadIds.slice(i, i + 10));
        }

        const commentResults = await Promise.all(chunks.map(async (chunk) => {
          const q = query(
            collectionGroup(db, "comments"),
            where("threadId", "in", chunk),
            where("authorId", "==", userId),
            orderBy("createdAt", Filtre)
          );
          const snapshot = await getDocs(q);
          return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        }));

        return commentResults.flat();
      } else {
        q = query(collectionGroup(db, "comments"), ...constraints);
      }
    }

    else if (threadId) {
      q = query(collection(db, "threads", threadId, "comments"), ...constraints);
    }

    else if (commentThreadList) {
      q = query(collection(db, "threads", commentThreadList, "comments"), ...constraints);
    }

    else {
      throw new Error("Aucun identifiant fourni pour récupérer les commentaires.");
    }

    if (!q) return [];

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
