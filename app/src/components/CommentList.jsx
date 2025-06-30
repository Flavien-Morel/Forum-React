import React, { useState, useEffect } from "react";
import { getComments, addComment } from "../Backend/Comment/CrudComments";
import { getAuth } from "firebase/auth";

import { FormatDate, updateDate } from "./Utils.jsx"

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";

const CommentsList = ({ threadId }) => {
  const [comments, setComments] = useState([]);
  const [newContent, setNewContent] = useState("");
  const [loading, setLoading] = useState(true);
  const user = getAuth().currentUser;

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments(threadId);
        setComments(data);
      } catch (err) {
        console.error("Erreur chargement commentaires :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [threadId]);

  const handleAddComment = async () => {
    if (!newContent.trim()) return;
    const comment = {
      authorId: user.uid,
      authorName: user.displayName || "Anonyme",
      content: newContent,
      likes: []
    };

    try {
      await addComment(threadId, comment);
      setNewContent("");
      const updated = await getComments(threadId);
      setComments(updated);
    } catch (err) {
      alert("Erreur ajout commentaire ❌");
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Supprimer ce commentaire ?")) return;

    try {
      await deleteComment(threadId, commentId);
      setComments(comments.filter(c => c.id !== commentId));
    } catch (err) {
      alert("Erreur suppression ❌");
    }
  };

  if (loading) return <p className="text-white">Chargement des commentaires...</p>;

  return (
    <div className="text-[#1a1a1a] p-4">

      <div className="mb-6">
        <textarea
          className="w-full border border-gray-500 rounded p-2 text-black"
          rows={2}
          placeholder="Écris un commentaire..."
          value={newContent}
          onChange={e => setNewContent(e.target.value)}
        />
        <button
          onClick={handleAddComment}
          className="flex bg-[#C2C2C2] text-[#323232] text-center border-2 border-black rounded pl-2 pr-1 pt-[4px] text-[17px] font-semibold mt-2"
        >
          Publier <img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px] translate-y-[-3px]" />
        </button>
      </div>

      {comments.map(comment => (
        <div key={comment.id} className="thread border-4 border-black p-3 text-[#000000] relative mb-6">
          <div className="flex justify-between thread-meta text-[30px] mb-2 font-bold">
            {comment.authorName} • {FormatDate(comment.createdAt)}
            {user && user.uid === comment.authorId && (
              <div className="flex gap-2 mb-auto mt-1 font-regular">
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Empêche la propagation du clic vers le parent
                    handleDelete(thread.id);
                  }}
                  className="bg-[#8A8A8A] text-[#323232] text-[15px] rounded-full px-2 py-1 border border-black hover:bg-[#777777] transition"
                >
                  Supprimer
                </button>
              
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Empêche la propagation du clic vers le parent
                    setEditingThreadId(thread.id);
                    setEditForm({ title: thread.title, content: thread.content });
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
        </div>
        //<div key={comment.id} className="mb-2 p-2 border border-gray-400 rounded">
        //  <div className="text-sm font-semibold">{comment.authorName}</div>
        //  <div className="text-md">{comment.content}</div>
        //  {user && user.uid === comment.authorId && (
        //    <button onClick={() => handleDeleteComment(comment.id)} className="text-red-600 text-sm">
        //      Supprimer
        //    </button>
        //  )}
        //</div>
      ))}
    </div>
  );
};

export default CommentsList;
