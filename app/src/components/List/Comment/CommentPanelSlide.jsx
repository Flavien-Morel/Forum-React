// CommentPanelSlide.jsx
import { useState, useEffect, useRef } from "react";

import { getPaddingComment } from "../../Utils";

import BackroundThreads from "../../../assets/img/ThreadPage/BackroundThread.png";


const ChildrenSidebar = ({
  commentId,
  comments,
  onClose,
  onReopenSidebar,
  renderComment,
  toggleReplies,
  openReplies,
  setOpenReplies,
  sidebarParentRef,
}) => {
  const [page, setPage] = useState(0);
  const pageSize = 5;
  const containerRef = useRef(null);
  const nextSidebarToOpen = useRef(null);

  useEffect(() => {
    setPage(0);
  }, [commentId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const buildVisibleChildrenList = () => {
    const result = [];

    const addWithChildren = (comment, depth = 1) => {
      result.push({ ...comment, depth });

      if (depth === 5 && comment.parentId != null) {
        nextSidebarToOpen.current = comment.parentId;
        return;
      }

      if (openReplies[comment.id]) {
        const children = comments.filter(c => c.parentId === comment.id);
        children.forEach(child => addWithChildren(child, depth + 1));
      }
    };

    const directChildren = comments.filter(c => c.parentId === commentId);
    directChildren.forEach(c => addWithChildren(c));

    return result;
  };

  const visibleChildren = buildVisibleChildrenList();

  // 🧠 Nouveau effet déclenché dès que le rendu est prêt
  useEffect(() => {
    if (nextSidebarToOpen.current) {
      onReopenSidebar(nextSidebarToOpen.current);
      nextSidebarToOpen.current = null;
    }
  }, [visibleChildren]); // 👈 visibleChildren vient d'être calculé


  const groupSize = 10;
  const groupedChildren = [];
  for (let i = 0; i < visibleChildren.length; i += groupSize) {
    groupedChildren.push(visibleChildren.slice(i, i + groupSize));
  }

  return (
    <div
      ref={containerRef}
      className="absolute left-16 top-[65px] w-[117.5rem] z-[999] overflow-y-auto transition-all duration-300"
    >
      <div className="space-y-4">
        {groupedChildren.map((group, index) => (
          <div key={index} className="space-y-4">
            <div
              className={`bg-cover bg-no-repeat rounded-lg ${getPaddingComment(group.length)}`}
              style={{
                backgroundImage: `url(${BackroundThreads})`,
                backgroundSize: "100% 100%",
                backgroundPosition: "center",
                imageRendering: "crisp-edges",
              }}
            >
              <div className="ml-5 mr-64">
                {group.map((comment, idx) => {
                  const depth = comment.depth || 1;
                  const marginLeft = `${depth * 4}rem`;
                  return (
                    <div key={comment.id} style={{ marginLeft }}>
                      {renderComment({ ...comment, depth, showSvg: comment.depth !== 1 })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChildrenSidebar;