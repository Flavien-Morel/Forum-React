import { deleteComment } from "../../../Backend/Comment/CrudComments.jsx";
import { updateComment, addComment } from "../../../Backend/Comment/CrudComments.jsx";
import { getComments } from "../../../Backend/Comment/CrudComments.jsx";
import { getAuth } from "firebase/auth";
import React, { useState, useEffect } from "react";
import { GetName } from "../../Utils.jsx";

export const handleDeleteComment = async (threadId, commentId, comments, setComments) => {
  if (!window.confirm("Supprimer ce commentaire ?")) return;
  try {
    await deleteComment(threadId, commentId);
    setComments(comments.filter(c => c.id !== commentId));
  } catch (err) {
    alert("Erreur suppression ❌");
  }
};

/**
 * Met à jour un commentaire existant
 */

export const handleUpdate = async ({ threadId, commentId, editForm, comments, setComments, setEditingCommentId }) => {
  try {
    await updateComment(threadId, commentId, editForm);
    const updated = comments.map(c => c.id === commentId ? { ...c, ...editForm } : c);
    setComments(updated);
    setEditingCommentId(null);
  } catch (err) {
    alert("Erreur modification ❌");
  }
};

/**
 * Ajoute une réponse à un commentaire
 */
export const handleReply = async ({ threadId, parentId, replyContent, setReplyContent, setReplyTo, Filtre, userId, setComments }) => {
  const user = getAuth().currentUser;
  try {
    await addComment(threadId, {
      content: replyContent,
      authorId: user.uid,
      authorName: user.displayName || "Anonyme",
      parentId,
      createdAt: new Date(),
    });
    setReplyContent("");
    setReplyTo(null);
    const data = await getComments(threadId, Filtre, null, userId);
    setComments(data);
  } catch (err) {
    console.error("Erreur lors de la réponse :", err);
  }
};

export const NameTile = ({ threadId = "null", commenThreadId = "null", commentParent = "null", commentId = "null" }) => {
  const [name, setName] = useState("");

  useEffect(() => {
    let isMounted = true;
    const fetchName = async () => {
      let title = "";
      try {
        title = await GetName(threadId, commenThreadId, commentParent, commentId);
      } catch {
        title = "";
      }
      if (isMounted) setName(title);
    };
    fetchName();
    return () => { isMounted = false; };
  }, [threadId, commentId]);

  return <span>{name}</span>;
};

export const ActionLink = (
  action, commentId, comments, 
  setReplyTo,
  setEditingCommentId, setEditForm,
  handleDeleteComment, threadId, setComments,
  toggleReplies
) => {
  if (action === "reply") {
    setReplyTo(commentId);
  } else if (action === "edit") {
    const comment = comments.find(c => c.id === commentId);
    if (comment) {
      setEditingCommentId(comment.id);
      setEditForm({ content: comment.content });
    }
  } else if (action === "delete") {
    setTimeout(() => {
      handleDeleteComment(threadId, commentId, comments, setComments)
    }, 200);
  } else if (action === "toggle") {
    toggleReplies(commentId)
  }
}