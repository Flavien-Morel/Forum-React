export const buildVisibleCommentsList = (
  comments,
  openReplies,
  sidebarParentRef,
  commentId = null // optionnel
) => {
  if (!Array.isArray(comments)) return [];

  const result = [];

  const initialDepth = commentId ? 1 : 0;

  const addWithChildren = (comment, depth = initialDepth) => {
    result.push({ ...comment, depth });

    if (depth === 4 && comment.parentId != null) {
      //sidebarParentRef.current = comment.parentId;
      return;
    }

    if (openReplies?.[comment.id]) {
      const children = comments.filter(c => c.parentId === comment.id);
      children.forEach(child => addWithChildren(child, depth + 1));
    }
  };                  

  const parents = comments.filter(c => c.parentId === commentId);
  parents.forEach(parent => addWithChildren(parent));

  return result;
};

export const cutComment = (visibleComments) => {
  const groupSize = 10;
  const groupedComments = [];
  for (let i = 0; i < visibleComments.length; i += groupSize) {
    groupedComments.push(visibleComments.slice(i, i + groupSize));
  }
  return groupedComments
} 