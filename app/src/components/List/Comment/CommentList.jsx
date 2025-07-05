import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getComments } from "../../../Backend/Comment/CrudComments.jsx";
import { getAuth } from "firebase/auth";

import { handleDeleteComment, handleUpdate, handleReply, ActionLink } from "./CommentActions.jsx"
import CommentItem from "./CommentItem.jsx";

//img
import BackroundThreads from "../../../assets/img/ThreadPage/BackroundThread.png";

const CommentsList = ({ threadId, Filtre = "desc", userId = "null",}) => {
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
    if (!loading && hash) {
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

const renderComment = (comment) => {
  const depth = typeof comment.depth === "number" ? comment.depth : 0;
  const marginLeft = `${depth === 0 ? 0 : depth * 4}rem`; // Exemple : 2.5rem par niveau

  return (
    <div key={comment.id} style={{ marginLeft }}>
      <CommentItem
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
          renderComment,
          comments,
          setComments,
          Filtre,
          userId,
          openReplies,
          depth,
        }}
      />
    </div>
  );
};

  const buildVisibleCommentsList = () => {
    const result = [];

    const addWithChildren = (comment, depth = 1) => {
      result.push({ ...comment, depth });

      if (openReplies[comment.id]) {
        const children = comments.filter(c => c.parentId === comment.id);
        children.forEach(child => addWithChildren(child, depth + 1));
      }
    };

    const parents = comments.filter(c => c.parentId === null);

    parents.forEach(parent => {
      addWithChildren(parent); 
    });

    return result;
  };

  const visibleComments = buildVisibleCommentsList();

  const groupSize = 10;
  const groupedComments = [];
  for (let i = 0; i < visibleComments.length; i += groupSize) {
    groupedComments.push(visibleComments.slice(i, i + groupSize));
  }

  const getPaddingClass = (count) => {
    console.log(count)
    if (count < 5) return "pt-2 pb-6";
    if (count <= 10) return "pt-24 pb-36";
    return "p-6";
  };


  if (loading) return <div className="text-white">Chargement des commentaires...</div>;

  return (
  <div>
    {groupedComments.map((group, index) => (
      <div
        key={index}
        className={`bg-center bg-cover bg-no-repeat rounded-lg center ${getPaddingClass(group.length)}`}
        style={{
          imageRendering: "crisp-edges",
          backgroundImage: `url(${BackroundThreads})`,
          backgroundSize: "100% 100%",
        }}
      >
        <div className="ml-28 mr-60 py-[2em]">
          {group.map((comment) => renderComment(comment, comment.depth))}
        </div>
      </div>
    ))}
  </div>
);


};

export default CommentsList;
