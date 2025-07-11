import React, { useRef, useEffect } from "react";
import { getComments } from "../Backend/Comment/CrudComments";
import { GetThreads } from "../Backend/Threads/CrudThreads";

export const FormatDate = (dateObj) => {
    //Time
  let date = dateObj?.toDate
    ? dateObj.toDate()
    : new Date(dateObj?.seconds * 1000);
    //Positionne
  return date?.toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric'
  }) || "";
};

export const updateDate = (date) => {
    if (!date) return;
    return "Modifier le " + FormatDate(date)
};

//Utils Comment
export const GetName = async (
  threadId = "null", 
  commentsThreadListId = "nul", 
  commentParents = "null", 
  commentId = "null") => {
  if (commentsThreadListId !== "null") {
    let commentMap = {};

    const commentThreadList = await getComments(undefined, "desc", null, undefined, commentsThreadListId);
    const buildCommentMap = (commentThreadList) => {
      const map = {};
      commentThreadList.forEach(comment => {
        map[comment.id] = comment;
      });
      return map;
    };

    commentMap = buildCommentMap(commentThreadList);
    return commentMap[commentParents].authorName
  }
  if (threadId !== "null") {
    const name = await GetThreads(null, null, null, null, null, threadId);
    if (Array.isArray(name) && name.length > 0 && name[0]?.title) {
      return name[0].title;
    } else {
      console.log("Aucun thread trouvé ou title manquant");
      return null;
    }
  }
  return "error";
};

//Padding Comment
export const getPaddingComment = (count) => {
  if (count < 5) return "pt-2 pb-6";
  if (count <= 10) return "pt-24 pb-36";
  return "pt-24 pb-36";
};