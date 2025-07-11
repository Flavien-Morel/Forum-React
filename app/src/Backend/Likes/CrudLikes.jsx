import { doc, onSnapshot, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../Config/firebaseConfig"; // adapte ce chemin

export const updatelike = async (params) => {
  const { threadId, commentId = null , userId } = params;

  let commentRef;

  if (threadId !== null && commentId != null) {
    commentRef = doc(db, "threads", threadId, "comments", commentId);
  } else {
    commentRef = doc(db, "threads", threadId);
  }

  const commentSnap = await getDoc(commentRef);

  if (commentSnap.exists()) {
    const data = commentSnap.data();
    const currentLikes = data.likes || [];

    let updatedLikes;
    if (currentLikes.includes(userId)) {
      // retirer le like
      updatedLikes = currentLikes.filter((id) => id !== userId);
    } else {
      // ajouter le like
      updatedLikes = [...currentLikes, userId];
    }

    await updateDoc(commentRef, {
      likes: updatedLikes,
    });
  }
};

export const getLikeCount = (params) => {
  const { threadId, commentId = null, setLikeCount } = params;

  // 🔐 SECURITÉ : threadId est obligatoire
  if (!threadId) {
    console.error("getLikeCount: threadId est manquant");
    return () => {}; // retourne une fonction vide (évite crash dans useEffect cleanup)
  }

  let commentRef;

  if (commentId !== null) {
    commentRef = doc(db, "threads", threadId, "comments", commentId);
  } else {
    commentRef = doc(db, "threads", threadId);
  }

  const unsubscribe = onSnapshot(commentRef, (docSnap) => {
    if (docSnap.exists()) {
      const data = docSnap.data();
      const likes = data.likes || [];

      setLikeCount(likes.length);
    } else {
      setLikeCount(0);
    }
  });

  return () => unsubscribe(); // <- pour cleanup dans useEffect
};
