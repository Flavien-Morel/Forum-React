import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getComments } from "../../../Backend/Comment/CrudComments.jsx";
import { getAuth } from "firebase/auth";

import { handleDeleteComment, handleUpdate, handleReply, ActionLink } from "./CommentActions.jsx"
import CommentItem from "./CommentItem.jsx";

const CommentsList = ({ threadId, Filtre = "desc", userId = "null"}) => {
  //Variable Page comment
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const commentRefs = useRef({});
  //Variable Comment parent
  const [replyTo, setReplyTo] = useState(null);
  const [replyContent, setReplyContent] = useState("");
  //Info user
  const user = getAuth().currentUser;
  const navigate = useNavigate();
  //Editing Comment
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editForm, setEditForm] = useState({ content: "" });
  //Open Parents
  const [openReplies, setOpenReplies] = useState({});
  //Location Page
  const location = useLocation();
  const isProfile = location.pathname === "/profile";
  //Info Page
  const hash = location.hash;
 const [searchParams] = useSearchParams();
const action = searchParams.get("action");
console.log("ACTION =", action);


 
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments(threadId, Filtre, userId);
        setComments(data);
        const commentMap = {};
        data.forEach(c => {
          commentMap[c.id] = c;
        });

      } catch (err) {
        console.error("Erreur chargement commentaires :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [threadId, Filtre]);

  // 🧠 Nouveau useEffect pour scroller une fois le DOM prêt
  useEffect(() => {
    console.log("✅ Nouvelle URL détectée :", location.pathname + location.search);
    if (!loading && hash && action) {
      const commentId = hash.replace("#comment-", "");

      const commentMap = {};
      comments.forEach(c => {
        commentMap[c.id] = c;
      });

      openParentReplies(commentId, commentMap);

      setTimeout(() => {
        const targetRef = commentRefs.current[commentId];
        if (targetRef) {
          targetRef.scrollIntoView({ behavior: "smooth", block: "center" });

          targetRef.classList.add("scale-105", "transition", "duration-1000");
          setTimeout(() => {
            targetRef.classList.remove("scale-105");
          }, 1200);

          ActionLink(action, commentId, comments, setReplyTo, setEditingCommentId, setEditForm, handleDeleteComment, threadId, setComments, toggleReplies)
        }
      }, 200);
      navigate(location.pathname + location.hash, { replace: true });
    }
  }, [loading, hash, location.search]); 

  const openParentReplies = (commentId, commentMap) => {
    const toOpen = {};
    let current = commentMap[commentId];

    while (current && current.parentId) {
      toOpen[current.parentId] = true;
      current = commentMap[current.parentId];
    }

    setOpenReplies((prev) => ({ ...prev, ...toOpen }));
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
    return filteredComments.map(comment => (
      <CommentItem
        key={comment.id}
        ref={(el) => {
          if (el) commentRefs.current[comment.id] = el;
        }}
        {...{
          comment,
          isProfile,
          user,
          navigate,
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
          depth,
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
