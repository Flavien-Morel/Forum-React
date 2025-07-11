import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { getAuth } from "firebase/auth";

import { getComments } from "../../../Backend/Comment/CrudComments.jsx";
import { getPaddingComment } from "../../Utils.jsx";
import { handleDeleteComment, ActionLink } from "./CommentActions.jsx"
import CommentItem from "./CommentItem.jsx";
import ChildrenSidebar from "./Panel/CommentPanelSlide.jsx";
import usePanelSlide from "./Panel/PanelSlideaction.jsx";
import { cutComment } from "./UtilsComment.jsx";

//img
import BackroundThreads from "../../../assets/img/ThreadPage/BackroundThread.png";
import CommentHead from "./CommentHead.jsx";

const CommentsList = ({ threadId, userId = "null", dateFilter = "desc", setDateFilter, categoryFilter = "null", setCategoryFilter}) => {
  //Variable Page comment
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const commentRefs = useRef({});
  //Variable Comment parent
  const [replyTo, setReplyTo] = useState(null);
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

  const {
    sidebarCommentId,
    setSidebarCommentId,
    setClosePanelSlide,
    sidebarParentRef,
    reopenSidebarFromChild,
    CloseSidebar,
    buildVisibleCommentsList,
  } = usePanelSlide({ comments, openReplies });

  //recup && update comment
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const data = await getComments(threadId, dateFilter, categoryFilter, userId);
        setComments(data);
      } catch (err) {
        console.error("Erreur chargement commentaires :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [threadId, dateFilter, comments]);

  // 🧠 useEffect scroller link action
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
          setTimeout(() => targetRef.classList.remove("scale-105"), 1200);

          ActionLink(action, commentId, comments, setReplyTo, setEditingCommentId, setEditForm, handleDeleteComment, threadId, setComments, toggleReplies);
        }
      }, 300);

      navigate(location.pathname + location.hash, { replace: true });
    }
  }, [loading, hash, location.search]);

  //open up to the desired given comment
  const openParentReplies = (commentId, commentMap) => {
    const toOpen = {};
    let current = commentMap[commentId];

    while (current && current.parentId) {
      toOpen[current.parentId] = true;
      current = commentMap[current.parentId];
    }

    setOpenReplies((prev) => ({ ...prev, ...toOpen }));
  };

  //open close comment
  const toggleReplies = (commentId) => {
    setOpenReplies(prev => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  //render foreground comment
  const renderComment = (comment) => {
    let depth = typeof comment.depth === "number" ? comment.depth : 0;
    depth = depth % 5 + 1;
    const marginLeft = `${depth === 0 ? 0 : depth * 4}rem`;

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
            setReplyTo,
            replyTo,
            toggleReplies,
            comments,
            setComments,
            dateFilter,
            userId,
            openReplies,
            depth,
            showSvg: comment.showSvg ?? comment.parentId !== null,
            setSidebarCommentId,
            sidebarCommentId,
            setClosePanelSlide,
          }}
        />
      </div>
    );
  };

  //recup comment view user
  const visibleComments = isProfile ? comments : buildVisibleCommentsList(comments, openReplies, sidebarParentRef);

  //recup comment in 10
  const groupedComments = cutComment(visibleComments)

  if (loading) return <div className="text-white">Chargement des commentaires...</div>;

  //return first
  return (
    <div className="flex items-start gap-4 relative">
      <div className="flex-1">
        {groupedComments.map((group, index) => (
          <div
            key={index}
            className={`bg-center bg-cover bg-no-repeat rounded-lg center ${getPaddingComment(group.length)}`}
            style={{
              imageRendering: "crisp-edges",
              backgroundImage: `url(${BackroundThreads})`,
              backgroundSize: "100% 100%",
            }}
          >
            {/* Comment Head */}
            {index === 0 && (
              <CommentHead
                isProfile={isProfile}
                dateFilter={dateFilter}
                setDateFilter={setDateFilter}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                threadId={threadId}
              />
            )}
            {/* Comment first */}
            <div className="ml-24 max-w-[1530px]">
              {group.map((comment) => renderComment(comment, comment.depth))}
            </div>
          </div>
        ))}
        {groupedComments.length == 0 && (
          <div
            className={`bg-center bg-cover bg-no-repeat rounded-lg center`}
            style={{
              imageRendering: "crisp-edges",
              backgroundImage: `url(${BackroundThreads})`,
              backgroundSize: "100% 100%",
            }}
          >
            <CommentHead
              isProfile={isProfile}
              dateFilter={dateFilter}
              setDateFilter={setDateFilter}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              threadId={threadId}
            />
          </div>
        )}
      </div>

        {/* Comment Panel slide */}
      {sidebarCommentId && (
        <ChildrenSidebar
          commentId={sidebarCommentId}
          comments={comments}
          renderComment={(c) => renderComment({ ...c, depth: 5 })}
          onClose={CloseSidebar}
          onReopenSidebar={reopenSidebarFromChild}
          openReplies={openReplies}
        />
      )}
    </div>
  );
};

export default CommentsList;