import { forwardRef, useState } from "react";

//Utils
import { FormatDate } from "../../Utils.jsx";
import { NameTile, handleUpdate, handleReply, } from "./CommentActions.jsx";
import LikePanel from "../../Like.jsx"

//img
import IconBook from "../../../assets/img/HomePage/Icon/book.webp";
import IconFeather from "../../../assets/img/HomePage/Icon/feather.webp";
import IconBarrier from "../../../assets/img/ThreadPage/Barrier.webp"

const CommentItem = forwardRef(({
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
  Filtre,
  userId,
  openReplies,
  depth,
  showSvg = false,
  setSidebarCommentId,
  sidebarCommentId,
  setClosePanelSlide,
}, ref) => {
  const [replyContent, setReplyContent] = useState("");

  const isOwner = user && user.uid === comment.authorId;

  //Number comment kids
  const countNestedReplies = (comments, parentId) => {
    const directChildren = comments.filter(c => c.parentId === parentId);
    let count = directChildren.length;

    for (const child of directChildren) {
      count += countNestedReplies(comments, child.id);
    }

    return count;
  };

  return (
    <div className={`flex flex-col`}>
      <div className="flex items-start">
        <div className="w-[40px] mr-3">
          {/* "⎿" */}
          {showSvg && depth <= 5 && !isProfile && (
            <svg width="40" height="40">
              <path d="M10 0 V30 H30" stroke="black" strokeWidth="3" fill="none" />
            </svg>
          )}
        </div>
        <div className="flex-1">
          <div 
            ref={ref}
            className={`thread border-4 border-black px-3 pb-3 ${isProfile ? "pt-1 cursor-pointer" : "pt-3"} text-black relative mb-6`}
            onClick={ 
                isProfile
                 ? () => navigate(`/thread/${comment.threadId}#comment-${comment.id}`)
                 : () => ""
                    }
          >
            {/* Meta infos */}
            <div className="flex justify-between thread-meta mb-2 font-bold">
              <div className="flex flex-col">
                <div className="text-[0.8em] text-gray-500 mt-1 leading-tight">
                  {isProfile && comment.parentId && (
                    <span>En réponse à <NameTile commenThreadId={comment.threadId} commentParent={comment.parentId} /> </span> 
                  )}
                  {isProfile && <span>Sur le post <NameTile threadId={comment.threadId} /></span>}
                </div>
                <span className="text-[30px] leading-none">
                  {comment.authorName} • {FormatDate(comment.createdAt)}
                </span>
              </div>
              {isOwner && (
                <div className={`flex gap-2 mb-auto ${isProfile ? "pt-3" : "pt-1"} font-regular`}>
                  <button onClick={
                            !isProfile
                              ? () => handleDeleteComment(threadId, comment.id, comments, setComments)
                              : () => {
                                        const url = `/thread/${comment.threadId}?action=delete#comment-${comment.id}`;
                                        window.location.href = url;
                                      }
                          } 
                          className="btn-action"
                    >
                    Supprimer
                  </button>
                  <button onClick={
                            !isProfile
                              ? () => {
                                        setEditingCommentId(comment.id);
                                        setEditForm({ content: comment.content });
                                      }
                              : () => {
                                        const url = `/thread/${comment.threadId}?action=edit#comment-${comment.id}`;
                                        window.location.href = url;
                                      }
                          } 
                          className="btn-action"
                  >
                    Modifier
                  </button>
                </div>
              )}
            </div>

            {/* Content */}
            {editingCommentId === comment.id ? (
              <div className="mt-2">
                <textarea
                  value={editForm.content}
                  onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                  className="w-full p-2 border rounded"
                />
                <div className="flex gap-2 my-2 ml-1">
                  <button onClick={() => handleUpdate({ threadId, commentId: comment.id, editForm, comments, setComments, setEditingCommentId })} className="flex bg-[#C2C2C2] text-[#323232] pl-2 pr-1 pt-[4px] rounded text-center border-2 border-black text-[17px] font-semibold">
                    Enregistrer <img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px] translate-y-[-3px]" />
                  </button>
                  <button onClick={() => setEditingCommentId(null)} className="flex bg-[#C2C2C2] text-[#323232] pl-2 pr-1 pt-[4px] rounded text-center border-2 border-black text-[17px] font-semibold">
                    Annuler<img src={IconBarrier} alt="Répondre" className="w-[29px] h-[29px] translate-y-[-2px]" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="thread-excerpt text-[25px] mb-2 drop-shadow break-words whitespace-pre-wrap">{comment.content}</div>
            )}

            {/* Actions */}
            <div className="thread-actions flex items-center justify-between gap-4 px-2 py-1">
              <LikePanel threadId={isProfile ? comment.threadId : threadId} commentId={comment.id} userId={user.uid}/>
              <div className="message-btn-container flex items-center">
                <button onClick={
                           !isProfile
                             ? () => { toggleReplies(comment.id);

                                       if (comment.depth === 4 && comment.parentId) {
                                        if (sidebarCommentId === comment.parentId) {
                                          // Ferme le panneau si c’est déjà ouvert sur ce commentaire
                                          setClosePanelSlide(true);
                                          setSidebarCommentId(null);
                                        } else {
                                          // Sinon, on ouvre normalement
                                          setSidebarCommentId(comment.parentId);
                                          setClosePanelSlide(false);
                                        }
                                       }
                                    }
                             : () => {
                                       const url = `/thread/${comment.threadId}?action=toggle#comment-${comment.id}`;
                                       window.location.href = url;
                                     }
                         } 
                        className="flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded px-2 py-1 text-[17px] font-semibold"
                >
                  Message
                  <img src={IconBook} alt="Msg" className="w-[25px] h-[25px] mr-1 ml-1" />
                  <span className="text-[#89ED37] py-px rounded-full ml-1 text-[17px]"
                        style={{ textShadow: `1px 1px 0 #213D09, -1px 1px 0 #213D09, 1px -1px 0 #213D09, -1px -1px 0 #213D09, 0 1px 0 #213D09, 1px 0 0 #213D09, 0 -1px 0 #213D09, -1px 0 0 #213D09`}}
                    >{countNestedReplies(comments, comment.id)}</span>
                </button>
                <button  
                        onClick={
                            !isProfile
                              ? () => { setReplyTo(comment.id) }
                              : () => {
                                        const url = `/thread/${comment.threadId}?action=reply#comment-${comment.id}`;
                                        window.location.href = url;
                                      }
                          } 
                        className="reply-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded pl-2 pr-1 py-[4px] text-[17px] font-semibold ml-3">
                  Répondre<img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px]" />
                </button>
              </div>
            </div>

            {/* Request */}
            {replyTo === comment.id && (
              <div className="mt-2">
                <textarea value={replyContent} onChange={(e) => setReplyContent(e.target.value)} className="w-full p-2 border rounded" placeholder="Votre réponse..." />
                <button onClick={() => {handleReply({ threadId, parentId: comment.id, replyContent, setReplyContent, setReplyTo, Filtre, userId, setComments })
                                        if (!openReplies[comment.id]) {
                                          toggleReplies(comment.id);
                                        }
                                        }} 
                        className="mt-2 ml-1 bg-[#C2C2C2] text-[#323232] text-center border-2 border-black px-3 py-1 rounded font-semibold">
                  Envoyer
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

export default CommentItem;
