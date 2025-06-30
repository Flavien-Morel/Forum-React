import React, { useEffect, useState } from "react";
import { GetThreads, deleteThread } from "../Backend/Threads/CrudThreads";
import BackroundInfo from "../assets/img/HomePage/BackroundInfo.webp";
import { getAuth } from "firebase/auth";

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";

// Composant Thread pour un sujet du forum
const ThreadList = ({ userId = "null", dateFilter = "desc", categoryFilter = "", threadsLimit = "null" }) => { // 1. Ajout des props
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = getAuth().currentUser;


  useEffect(() => {
    const fetchThreads = async () => { 
      try {
        const data = await GetThreads(userId, dateFilter, threadsLimit); 
        setThreads(data);
      } catch (err) {
        alert("Erreur lors du chargement des threads");
      } finally {
        setLoading(false);
      }
    };

    fetchThreads();
  }, [dateFilter]);

  const handleDelete = async (threadId) => {
    if (!window.confirm("Confirmer la suppression du thread ?")) return;
    try {
      await deleteThread(threadId);
      setThreads(threads.filter(t => t.id !== threadId));
    } catch (err) {
      alert("Erreur lors de la suppression");
    }
  };

  if (loading) return <div className="text-white p-4">Chargement...</div>;

   return (
    <div className="space-y-4 p-4">
      {threads.map(thread => {
        // Formatage de la date ici, pour chaque thread
        let date = null;
        if (thread.createdAt) {
          date = thread.createdAt.toDate
            ? thread.createdAt.toDate()
            : new Date(thread.createdAt.seconds * 1000);
        }
        const dateString = date
          ? date.toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })
          : "";

        return (
          <div key={thread.id}
              className="thread-backround border-4 border-black bg-cover bg-center rounded-lg shadow-lg px-4 pt-6 mb-3"
              style={{ imageRendering: "crisp-edges",
                       backgroundImage: `url('${BackroundInfo}')`
              }}>
            <div className="thread border-4 border-black p-3 rounded-lg font-bold bg-[#A09172aa] text-[#cfcfcf] relative mb-6">
              <div className="flex justify-between">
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
                {location.pathname == '/profile' && user && user.uid === thread.authorId && (
                    <div className="flex gap-3 mb-auto mt-1 font-regular">
                      <button onClick={() => handleDelete(thread.id)} 
                              className="bg-[#8A8A8A] text-[#323232] rounded-full px-2 py-1 border border-black hover:bg-[#777777] transition">Supprimer</button>
                      <button onClick={() => handleDelete(thread.id)} 
                              className="bg-[#8A8A8A] text-[#323232] rounded-full px-2 py-1 border border-black hover:bg-[#777777] transition">Modifier</button>
                    </div>
                )}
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
                Posté par {thread.authorName} • {dateString}
              </div>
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
              {/* Actions */}
              <div className="thread-actions flex items-center justify-between gap-4 px-2 py-1">
                <div className="eyes-counter flex items-center bg-[#C2C2C2] border-2 border-black rounded px-2 py-1 text-[#89ED37] text-[17px] cursor-pointer"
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
                  <img src={IconXp} alt="Vue" className="w-[28px] h-[28px] mr-1" />
                  120
                </div>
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
          </div>
        );
      })}
    </div>
  );
};

export default ThreadList;