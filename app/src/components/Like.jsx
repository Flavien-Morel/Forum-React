// LikePanel.jsx
import { useEffect, useState } from "react";
import { getLikeCount, updatelike } from "../Backend/Likes/CrudLikes"

import IconXp from "../assets/img/HomePage/Icon/xp.webp";

const LikePanel = ({ threadId, commentId = undefined, userId, }) => {
  const [likeCount, setLikeCount] = useState(0);
  
  useEffect(() => {
    if ((!threadId && !commentId) || !userId) return;
  
    const unsubscribe = getLikeCount({
      threadId,
      commentId,
      setLikeCount
    });
  
    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe(); // nettoie l'écouteur si défini
      }
    };
  }, [threadId, commentId, userId]);


  const toggleLike = async () => {
    if (!userId) return;

    const params = {
      threadId: threadId,
      commentId: commentId,
      userId: userId
    };

    updatelike(params)
  };

  return (
    <div onClick={toggleLike}
         className="eyes-counter flex items-center bg-[#C2C2C2] border-2 border-black rounded px-2 py-1 text-[#89ED37] text-[17px] cursor-pointer" style={{ textShadow: `1px 1px 0 #213D09, -1px 1px 0 #213D09, 1px -1px 0 #213D09, -1px -1px 0 #213D09, 0 1px 0 #213D09, 1px 0 0 #213D09, 0 -1px 0 #213D09, -1px 0 0 #213D09` }}>
        <img src={IconXp} alt="Vue" className="w-[28px] h-[28px] mr-1" />
        {likeCount}
    </div>
  );
};

export default LikePanel;

              {/*<div className="eyes-counter flex items-center bg-[#C2C2C2] border-2 border-black rounded px-2 py-1 text-[#89ED37] text-[17px] cursor-pointer" style={{ textShadow: `1px 1px 0 #213D09, -1px 1px 0 #213D09, 1px -1px 0 #213D09, -1px -1px 0 #213D09, 0 1px 0 #213D09, 1px 0 0 #213D09, 0 -1px 0 #213D09, -1px 0 0 #213D09` }}>
                <img src={IconXp} alt="Vue" className="w-[28px] h-[28px] mr-1" />
                120
              </div>*/}