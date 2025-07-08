import { useState, useEffect, useRef } from "react";

import { buildVisibleCommentsList } from "../UtilsComment";

//management Panel Slide Comment
const usePanelSlide = ({ comments, openReplies }) => {
  const [sidebarCommentId, setSidebarCommentId] = useState(null);
  const [closePanelSlide, setClosePanelSlide] = useState(true);
  const sidebarParentRef = useRef(null);
  const justClosedRef = useRef(false);

  //Close sidebar
  const CloseSidebar = () => {
    justClosedRef.current = true;
    setClosePanelSlide(true);
    setSidebarCommentId(null);
  };

  //open kids Panle Slide
  const reopenSidebarFromChild = (newParentId) => {
    CloseSidebar();
    setTimeout(() => {
      setSidebarCommentId(newParentId);
      setClosePanelSlide(false);
    }, 50);
  };


  useEffect(() => {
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

  //Management Close
  useEffect(() => {
    if (justClosedRef.current) {
      const timeout = setTimeout(() => {
        justClosedRef.current = false;
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [closePanelSlide]);

  //clean sidebar meta
  useEffect(() => {
    if (closePanelSlide) {
      CloseSidebar();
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
    CloseSidebar,
    buildVisibleCommentsList,
  };
};

export default usePanelSlide;
