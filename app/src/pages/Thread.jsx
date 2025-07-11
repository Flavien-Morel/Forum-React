import React, { useEffect, useState, Suspense } from "react";
import { useParams } from "react-router-dom";
import { getAuth } from "firebase/auth";
import Navbar from "../components/Navbar";

import { GetThreads } from "../Backend/Threads/CrudThreads";
import { FormatDate, updateDate } from "../components/Utils";
const CommentsList = React.lazy(() => import('../components/List/Comment/CommentList'));
import LikePanel from "../components/Like";

// Exemple d'import d'image (à adapter selon votre structure)
import Backround from "../assets/img/Components/Backround.webp";
import Exemplebg from "../assets/img/HomePage/BackroundInfo.webp";

import IconBook from "../assets/img/HomePage/Icon/book.webp";
import IconFeather from "../assets/img/HomePage/Icon/feather.webp";

export default function Thread() {
  const { id } = useParams();
  const [thread, setThread] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = getAuth().currentUser;

  let userId = "null"

  if (user) {
    userId = user.uid
  } 

  //Filtre
  const [dateFilter, setDateFilter] = useState('desc');


  useEffect(() => {
    const fetchThread = async () => {
      try {
        const data = await GetThreads(null, null, null, null, null, id);

        if (data.length >= 0) {
          setThread(data[0]);
        } else {
          console.error("❌ Aucun thread trouvé");
        }
      } catch (err) {
        console.error("❌ Erreur de chargement :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchThread();
  }, [id]);
  
  if (loading) return <div className="text-white p-4">Chargement du thread...</div>;
  if (!thread) return <div className="text-red-600 p-4">Thread introuvable ❌</div>;

  return (
    <div
      className="min-h-screen text-[#121212] bg-cover flex gap-[2%] flex-wrap content-start"
      style={{
        fontFamily: "'Pixelify SemiBold', Arial, sans-serif",
        backgroundImage: `url('${Backround}')`,
        backgroundSize: "128px 128px",
        imageRendering: "pixelated",
      }}
    >
      {/* Navbar */}
      <Navbar user={null}/>

      {/* Hero */}
      <section
        className="flex items-center justify-center min-h-[220px] bg-cover bg-center bg-no-repeat border-4 border-black rounded-lg mx-[3vw] mt-20 mb-10 p-3 max-w-[94vw] w-full"
        style={{ imageRendering: "crisp-edges",
                 backgroundImage: `url('${Exemplebg}')`
         }}
      >
        <div className="thread border-4 border-black p-2 rounded-lg font-bold bg-[#A09172aa] text-[#cfcfcf] relative m-3 w-full">
          <div className="thread-title text-[30px] font-bold text-[#D0FA98] mb-1"
               style={{ textShadow: `
                          1px 1px 0 #302101,
                          -1px 1px 0 #302101,
                          1px -1px 0 #302101,
                          -1px -1px 0 #302101,
                          0 1px 0 #302101,
                          1px 0 0 #302101,
                          0 -1px 0 #302101,
                          -1px 0 0 #302101
                        `
                }}>
            {thread.title}
          </div>
          <div className="thread-meta text-[22px] text-[#66B152] mb-2"
               style={{ textShadow: `
                          1px 1px 0 #392604,
                          -1px 1px 0 #392604,
                          1px -1px 0 #392604,
                          -1px -1px 0 #392604,
                          0 1px 0 #392604,
                          1px 0 0 #392604,
                          0 -1px 0 #392604,
                          -1px 0 0 #392604
                        `}}>
            Posté par {thread.authorName} • {FormatDate(thread.createdAt)}</div>
            <span className="opacity-45 text-[17px]">{updateDate(thread.updatedAt)}</span>
          <div className="thread-excerpt text-[25px] text-[#675C43] mb-2 drop-shadow"
               style={{ textShadow: `
                          2px 2px 0 #A09172,
                          -2px 2px 0 #A09172,
                          2px -2px 0 #A09172,
                          -2px -2px 0 #A09172,
                          0 2px 0 #A09172,
                          2px 0 0 #A09172,
                          0 -2px 0 #A09172,
                          -2px 0 0 #A09172
                        `}}>
            {thread.content}
          </div>
          {/* Actions (exemple) */}
          <div className="thread-actions flex items-center justify-between gap-4 px-2 py-1">
            <LikePanel threadId={thread.id} userId={userId}/>
            <div className="message-btn-container flex items-center">
              <button className="message-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded px-2 py-1 text-[17px] font-semibold">
                Message
                <img src={IconBook} alt="Msg" className="w-[25px] h-[25px] mr-1 ml-1" />
                <span className="text-[#89ED37] py-px rounded-full ml-1 text-[17px]"
                      style={{ textShadow: `
                          1px 1px 0 #213D09,
                          -1px 1px 0 #213D09,
                          1px -1px 0 #213D09,
                          -1px -1px 0 #213D09,
                          0 1px 0 #213D09,
                          1px 0 0 #213D09,
                          0 -1px 0 #213D09,
                          -1px 0 0 #213D09
                        `}}>
                  5
                </span>
              </button>
              <button className="reply-btn flex items-center bg-[#C2C2C2] text-[#323232] border-2 border-black rounded pl-2 pr-1 py-[4px] text-[17px] font-semibold ml-3">
                Répondre
                <img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px]" />
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* Main */}
      <main className="w-[99%] mx-auto px-2 ml-6">
        <Suspense fallback={<div>Chargement...</div>}>
          <CommentsList 
            threadId={id} 
            dateFilter={dateFilter} 
            setDateFilter={setDateFilter}
            categoryFilter={null}
            setCategoryFilter={null}
          />
        </Suspense>

      </main>

      {/* Footer */}
      <footer className="text-center py-5 bg-[#f0f0f0] text-[#888] w-full h-[5%]">
        Forum Minecraft &copy; 2025
      </footer>
    </div>
  );
}
