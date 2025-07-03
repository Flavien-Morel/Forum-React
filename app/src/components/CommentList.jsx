import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getComments, deleteComment, updateComment, addComment } from "../Backend/Comment/CrudComments";
import { getAuth } from "firebase/auth";

import { FormatDate, GetName, updateDate } from "./Utils.jsx"

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";
import IconBarrier from "../assets/img/ThreadPage/Barrier.webp"

const CommentsList = ({ threadId, Filtre = "desc", userId = "null"}) => {
  //Variable Page comment
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  //Variable Comment parent
  const [replyTo, setReplyTo] = useState(null);
  const [replyContent, setReplyContent] = useState("");
  //Info user
  const user = getAuth().currentUser;
  //Editing Comment
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editForm, setEditForm] = useState({ content: "" });
  //Open Parents
  const [openReplies, setOpenReplies] = useState({});
  //Location Page
  const location = useLocation();
  const isProfile = location.pathname === "/profile";
 
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments(threadId, Filtre, userId);
        setComments(data);
      } catch (err) {
        console.error("Erreur chargement commentaires :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [threadId, Filtre]);

  const NameTile = ({ threadId = "null", commenThreadId = "null", commentParent = "null", commentId = "null"}) => {
    const [name, setName] = useState("");
    
    useEffect(() => {
      let isMounted = true;
      const fetchName = async () => {
        let title = "";
        try {
          title = await GetName(threadId, commenThreadId, commentParent, commentId);
        } catch (e) {
          title = "";
        }
        if (isMounted) setName(title);
      };
      fetchName();
      return () => { isMounted = false; };
    }, [threadId, commentId]);
  
    return <span>{name}</span>;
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

  const handleUpdate = async (commentId) => {
    try {
      await updateComment(threadId, commentId, editForm);
      const updated = comments.map(c => c.id === commentId ? { ...c, ...editForm } : c);
      setComments(updated);
      setEditingCommentId(null);
    } catch (err) {
      alert("Erreur modification ❌");
    }
  };

  const handleReply = async (parentId) => {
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
      const data = await getComments(threadId, Filtre, userId);
      setComments(data);
    } catch (err) {
      console.error("Erreur lors de la réponse :", err);
    }
  };

  const toggleReplies = (commentId) => {
      setOpenReplies(prev => ({
        ...prev,
        [commentId]: !prev[commentId],
      }));
    };
  
  const countNestedReplies = (comments, parentId) => {
    const directChildren = comments.filter(c => c.parentId === parentId);
    let count = directChildren.length;
  
    for (const child of directChildren) {
      count += countNestedReplies(comments, child.id);
    }

    return count;
  };
  
  const renderNestedComments = (comments, parentId = null, depth = 1) => {
    const filteredComments = isProfile
      ? comments
      : comments.filter(c => c.parentId === parentId);
    return filteredComments
      .map(comment => (
          <div
            key={comment.id}
            className={`flex flex-col ${comment.parentId && !isProfile ? 'ml-20' : ''}`}
          >
            <div className="flex items-start w-full">
              {/* SVG uniquement pour les parents racines */}
              <div className="w-[40px] mr-3">
                {comment.parentId && !isProfile &&(
                  <svg width="40" height="40">
                    <path d="M10 0 V30 H30" stroke="black" strokeWidth="3" fill="none" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
            <div className={`thread border-4 border-black px-3 pb-3 ${isProfile ? 'pt-1' : 'pt-3'} text-[#000000] relative mb-6`}>
              <div className="flex justify-between thread-meta mb-2 font-bold">
                 <div className="flex flex-col">
                    <div className="text-[0.8em] text-gray-500 mt-1 leading-tight">
                   {isProfile && comment.parentId && (
                     <span>
                       En réponse à <NameTile commenThreadId={comment.threadId} commentParent={comment.parentId} /> <> </>
                     </span>
                   )}
                   {isProfile && (
                      <span>Sur le post <NameTile threadId={comment.threadId} /></span>
                   )}
                   </div>
                   
                   <span className="text-[30px] leading-none">
                     {comment.authorName} • {FormatDate(comment.createdAt)}
                   </span>
                 </div>
                    {user && user.uid === comment.authorId && (
                      <div className={`flex gap-2 mb-auto ${isProfile ? 'pt-3' : 'pt-1'} font-regular`}>
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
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
              
                {editingCommentId === comment.id ? (
                  <div className="mt-2">
                    <textarea
                      value={editForm.content}
                      onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                      className="w-full p-2 border rounded"
                    />
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleUpdate(comment.id)}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Enregistrer
                      </button>
                      <button
                        onClick={() => setEditingCommentId(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                    <div className="thread-excerpt text-[25px] mb-2 drop-shadow">
                      {comment.content}
                    </div>
                )}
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
                    <button  onClick={() => toggleReplies(comment.id)}
                             disabled={isProfile}
                             className="message-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded px-2 py-1 text-[17px] font-semibold">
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
                      {countNestedReplies(comments, comment.id)}
                      </span>
                    </button>
                    <button
                      onClick={() => setReplyTo(comment.id)}
                      className="reply-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded pl-2 pr-1 py-[4px] text-[17px] font-semibold ml-3"
                    >
                      Répondre<img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px]" />
                    </button>
                  </div>
                </div>
                          
                {replyTo === comment.id && (
                  <div className="mt-2">
                    <textarea
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      className="w-full p-2 border rounded"
                      placeholder="Votre réponse..."
                    />
                    <button
                      onClick={() => handleReply(comment.id)}
                      className="mt-1 bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Envoyer
                    </button>
                  </div>
                )}
              </div>
              </div>
              </div>
              {openReplies[comment.id] && renderNestedComments(comments, comment.id, depth + 1)}
            </div>
        ));
  };


  if (loading) return <div className="text-white">Chargement des commentaires...</div>;

  return (
    <div className="text-black">
      {renderNestedComments(comments)}
    </div>
  );
};

export default CommentsList;
