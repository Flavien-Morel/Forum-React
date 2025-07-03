import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getComments } from "../../../Backend/Comment/CrudComments.jsx";
import { getAuth } from "firebase/auth";

import { FormatDate, updateDate } from "../../Utils.jsx"
import { handleDeleteComment, handleUpdate, handleReply, NameTile } from "./CommentActions.jsx"
import CommentItem from "./CommentItem.jsx";

import IconBook from "../../../assets/img/HomePage/Icon/book.png";
import IconXp from "../../../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../../../assets/img/HomePage/Icon/feather.png";
import IconBarrier from "../../../assets/img/ThreadPage/Barrier.webp"

const CommentsList = ({ threadId, Filtre = "desc", userId = "null"}) => {
  //Variable Page comment
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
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
    return filteredComments.map(comment => (
      <CommentItem
        key={comment.id}
        {...{
          comment,
          isProfile,
          user,
          threadId,
          editingCommentId,
          setEditingCommentId,
          editForm,
          setEditForm,
          handleDeleteComment,
          handleUpdate,
          handleReply,
          setReplyTo,
          replyTo,
          replyContent,
          setReplyContent,
          countNestedReplies,
          toggleReplies,
          renderNestedComments,
          comments,
          setComments,
          Filtre,
          userId,
          openReplies,
        }}
      />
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
