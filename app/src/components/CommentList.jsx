import React, { useState, useEffect } from "react";
import { getComments, deleteComment, updateComment } from "../Backend/Comment/CrudComments";
import { getAuth } from "firebase/auth";

import { FormatDate, updateDate } from "./Utils.jsx"

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";
import IconBarrier from "../assets/img/ThreadPage/Barrier.webp"

const CommentsList = ({ key = 0, threadId, Filtre = "desc" }) => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getAuth().currentUser;

  //Editing
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editForm, setEditForm] = useState({ content: "" });

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments(threadId, Filtre);
        setComments(data);
      } catch (err) {
        console.error("Erreur chargement commentaires :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [threadId, key, Filtre]);

  //Delete Comment
  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Supprimer ce commentaire ?")) return;

    try {
      await deleteComment(threadId, commentId);
      setComments(comments.filter(c => c.id !== commentId));
    } catch (err) {
      alert("Erreur suppression ❌");
    }
  };

  //Update Comment
  const handleUpdate = async (threadId, commentId) => {
    await updateComment(threadId, commentId, editForm);
    const updated = comments.map(t =>
      t.id === commentId ? { ...t, ...editForm } : t
    );
    setComments(updated);
    setEditingCommentId(null);
  };
  

  if (loading) return <p className="text-white">Chargement des commentaires...</p>;

  return (
    <div className="text-[#1a1a1a] px-4">

      {comments.map(comment => (
        <div key={comment.id} className="thread border-4 border-black p-3 text-[#000000] relative mb-6">
          {editingCommentId === comment.id ? (
                          <div onClick={(e) => {e.stopPropagation();}}>
                            <textarea value={editForm.content} onChange={e => setEditForm({ ...editForm, content: e.target.value })} className="w-full p-2 mb-2 rounded text-black" placeholder="Contenu" />
                            <div className="flex gap-2">
                              <button className="flex bg-[#C2C2C2] text-[#323232] text-center border-2 border-black rounded pl-2 pr-1 pt-[4px] text-[17px] font-semibold" onClick={() => handleUpdate(threadId, comment.id)}>
                                  Enregistrer<img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px] translate-y-[-3px]" />
                              </button>
                              <button className="flex bg-[#C2C2C2] text-[#323232] text-center border-2 border-black rounded pl-2 pr-1 pt-[4px] text-[17px] font-semibold" onClick={() => setEditingThreadId(null)}>
                                  Annuler<img src={IconBarrier} alt="Répondre" className="w-[29px] h-[29px] translate-y-[-2px]" />
                              </button>
                            </div>
                          </div>
                        ) : ( <>
          <div className="flex justify-between thread-meta text-[30px] mb-2 font-bold">
            {comment.authorName} • {FormatDate(comment.createdAt)}
            {user && user.uid === comment.authorId && (
              <div className="flex gap-2 mb-auto mt-1 font-regular">
                <button
                  onClick={(e) => {
                    handleDeleteComment(comment.id);
                  }}
                  className="bg-[#8A8A8A] text-[#323232] text-[15px] rounded-full px-2 py-1 border border-black hover:bg-[#777777] transition"
                >
                  Supprimer
                </button>
              
                <button
                  onClick={(e) => {
                    setEditingCommentId(comment.id);
                    setEditForm({ content: comment.content });
                  }}
                  className="bg-[#8A8A8A] text-[#323232] text-[15px] rounded-full px-2 py-1 border border-black hover:bg-[#777777] transition"
                >
                  Modifier
                </button>
              </div>
            )}
          </div>
          <div className="thread-excerpt text-[25px] mb-2 drop-shadow">
            {comment.content}
          </div>
          {/* Actions (exemple) */}
          <div className="thread-actions flex items-center justify-between gap-4 px-2 py-1">
            <div className="eyes-counter flex items-center bg-[#C2C2C2] border-2 border-black rounded px-2 py-1 text-[#89ED37] text-[17px] cursor-pointer"
                 style={{ textShadow: `
                          1px 1px 0 #213D09,
                          -1px 1px 0 #213D09,
                          1px -1px 0 #213D09,
                          -1px -1px 0 #213D09,
                          0 1px 0 #213D09,
                          1px 0 0 #213D09,
                          0 -1px 0 #213D09,
                          -1px 0 0 #213D09
                        `}}>
              <img src={IconXp} alt="Vue" className="w-[28px] h-[28px] mr-1" />
              120
            </div>
            <div className="message-btn-container flex items-center">
              <button className="message-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded px-2 py-1 text-[17px] font-semibold">
                Message
                <img src={IconBook} alt="Msg" className="w-[25px] h-[25px] mr-1 ml-1" />
                <span className="text-[#89ED37] py-px rounded-full ml-1 text-[17px]"
                      style={{ textShadow: `
                          1px 1px 0 #213D09,
                          -1px 1px 0 #213D09,
                          1px -1px 0 #213D09,
                          -1px -1px 0 #213D09,
                          0 1px 0 #213D09,
                          1px 0 0 #213D09,
                          0 -1px 0 #213D09,
                          -1px 0 0 #213D09
                        `}}>
                  5
                </span>
              </button>
              <button className="reply-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded pl-2 pr-1 py-[4px] text-[17px] font-semibold ml-3">
                Répondre
                <img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px]" />
              </button>
            </div>
          </div>
        </>)}
        </div>
      ))}
    </div>
  );
};

export default CommentsList;
