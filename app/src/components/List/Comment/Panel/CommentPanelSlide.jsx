// CommentPanelSlide.jsx
import { useState, useEffect, useRef } from "react";

import { getPaddingComment } from "../../../Utils";
import { buildVisibleCommentsList, cutComment } from "../UtilsComment";

import BackroundThreads from "../../../../assets/img/ThreadPage/BackroundThread.png";


const ChildrenSidebar = ({
  commentId,
  comments,
  renderComment,
  onClose,
  onReopenSidebar,
  openReplies,
}) => {

  const containerRef = useRef(null);
  const nextSidebarToOpen = useRef(null);

  //Detecte Close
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

  //recup comment view user
  const visibleChildren = buildVisibleCommentsList(comments, openReplies, nextSidebarToOpen, commentId)

  // 🧠 open kids comment Panel Slide
  useEffect(() => {
    if (nextSidebarToOpen.current) {
      onReopenSidebar(nextSidebarToOpen.current);
      nextSidebarToOpen.current = null;
    }
  }, [visibleChildren]); 

  const groupedChildren = cutComment(visibleChildren)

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