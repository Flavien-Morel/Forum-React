import { useState, useEffect, useRef } from "react";

const usePanelSlide = ({ comments, openReplies }) => {
  const [sidebarCommentId, setSidebarCommentId] = useState(null);
  const [closePanelSlide, setClosePanelSlide] = useState(true);
  const sidebarParentRef = useRef(null);
  const justClosedRef = useRef(false);

  const buildVisibleCommentsList = () => {
    const result = [];

    const addWithChildren = (comment, depth = 0) => {
      result.push({ ...comment, depth });

      if (depth === 4 && comment.parentId != null) {
        sidebarParentRef.current = comment.parentId;
        return;
      }

      if (openReplies[comment.id]) {
        const children = comments.filter(c => c.parentId === comment.id);
        children.forEach(child => addWithChildren(child, depth + 1));
      }
    };

    const parents = comments.filter(c => c.parentId === null);
    parents.forEach(parent => addWithChildren(parent));

    return result;
  };

  const forceCloseSidebar = () => {
    justClosedRef.current = true;
    setClosePanelSlide(true);
    setSidebarCommentId(null);
  };

  const reopenSidebarFromChild = (newParentId) => {
    forceCloseSidebar();
    setTimeout(() => {
      setSidebarCommentId(newParentId);
      setClosePanelSlide(false);
    }, 50);
  };

  useEffect(() => {
    const visibleComments = buildVisibleCommentsList();

    if (
      sidebarParentRef.current &&
      closePanelSlide &&
      !justClosedRef.current &&
      !sidebarCommentId
    ) {
      setTimeout(() => {
        setSidebarCommentId(sidebarParentRef.current);
        setClosePanelSlide(false);
      }, 50);
    }
  }, [comments, openReplies]);

  useEffect(() => {
    if (justClosedRef.current) {
      const timeout = setTimeout(() => {
        justClosedRef.current = false;
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [closePanelSlide]);

  useEffect(() => {
    if (closePanelSlide) {
      forceCloseSidebar();
      sidebarParentRef.current = null;
    }
  }, [closePanelSlide]);

  return {
    sidebarCommentId,
    setSidebarCommentId,
    closePanelSlide,
    setClosePanelSlide,
    sidebarParentRef,
    reopenSidebarFromChild,
    forceCloseSidebar,
    buildVisibleCommentsList,
  };
};

export default usePanelSlide;
