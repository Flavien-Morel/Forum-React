import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";
import { getAuth } from "firebase/auth";
import Navbar from "../components/Navbar";

import { GetThreads } from "../Backend/Threads/CrudThreads";
import { addComment } from "../Backend/Comment/CrudComments";
import { FormatDate, updateDate } from "../components/Utils";
import CommentsList from "../components/CommentList"

// Exemple d'import d'image (à adapter selon votre structure)
import Backround from "../assets/img/Components/Backround.png";
import BackroundThreads from "../assets/img/ThreadPage/BackroundThread.png";
import Exemplebg from "../assets/img/HomePage/BackroundInfo.webp";

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";

export default function Thread() {
  const { id } = useParams();
  const [thread, setThread] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newContent, setNewContent] = useState("");
  const user = getAuth().currentUser;

  //Filtre
  const [dateFilter, setDateFilter] = useState('desc');
  const [categoryFilter, setCategoryFilter] = useState('');

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchThread = async () => {
      try {
        const data = await GetThreads(null, null, null, id);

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

   const handleAddComment = async () => {
      //if (user)
          if (!newContent.trim()) return;
          const comment = {
            authorId: user.uid,
            authorName: user.displayName || "Anonyme",
            content: newContent,
            likes: []
          };
  
          try {
            await addComment(id, comment);
            setNewContent("");
            setRefreshKey(prev => prev + 1);
          } catch (err) {
            alert("Erreur ajout commentaire ❌");
          }
    };
  

  if (loading) return <div className="text-white p-4">Chargement du thread...</div>;
  if (!thread) return <div className="text-red-600 p-4">Thread introuvable ❌</div>;

  return (
    <div
      className="min-h-screen text-[#121212] bg-cover flex gap-[2%] flex-wrap content-start"
      style={{
        fontFamily: "'Pixelify SemiBold', Arial, sans-serif",
        backgroundImage: `url('${Backround}')`,
        backgroundSize: "128px 128px",
      }}
    >
      {/* Navbar */}
      <Navbar user={null}/>

      {/* Hero */}
      <section
        className="flex items-center justify-center min-h-[220px] bg-cover bg-center bg-no-repeat border-4 border-black rounded-lg mx-[3vw] my-20 p-3 max-w-[94vw] w-full"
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

      </section>

      {/* Main */}
      <main
        className="w-[99%] mx-auto px-2 ml-6 bg-center bg-cover bg-no-repeat rounded-lg pt-10 pb-16"
        style={{ imageRendering: "crisp-edges",
                 backgroundImage: `url(${BackroundThreads})`,
                  backgroundSize: "100% 100%"
         }}
      >
        <div className="ml-48 mr-60">
          <div className="p-2 flex justify-between items-center text-sm rounded">
            <h2 className="font-bold  flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-2 py-2 text-[27px]">
              Mes Commentaires
            </h2>
              <div className="font-bold  flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[15px]">
                <div>
                    <label htmlFor="filter-date" className="font-medium mb-1">
                      Filtrer par date :
                    </label>
                    <select
                      id="filter-date"
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="border-black border-2 rounded-[15px] px-2 py-1 mx-2 bg-[#8A8A8A]"
                    >
                      <option value="desc">Plus récent</option>
                      <option value="asc">Plus ancien</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="filter-category" className="font-medium mb-1">
                      Filtrer par catégorie :
                    </label>
                    <select
                      id="filter-category"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      className="border-black border-2 rounded-[15px] px-2 py-1 mx-2 bg-[#8A8A8A]"
                    >
                      <option value="">Toutes les catégories</option>
                      <option value="Prison">Prison</option>
                      <option value="Bedwars">Bedwars</option>
                      <option value="Serveur">Serveur</option>
                    </select>
                </div>
              </div>
          </div>
          {/* Exemple de thread */}
          <div className="mb-2 p-4">
            <textarea
              className="w-full border border-gray-500 rounded p-2 text-black"
              rows={2}
              placeholder="Écris un commentaire..."
              value={newContent}
              onChange={e => setNewContent(e.target.value)}
            />
            <button
              onClick={handleAddComment}
              className="flex bg-[#C2C2C2] text-[#323232] text-center border-2 border-black rounded pl-2 pr-1 pt-[4px] text-[17px] font-semibold mt-2"
            >
              Publier <img src={IconFeather} alt="Répondre" className="w-[29px] h-[29px] translate-y-[-3px]" />
            </button>
          </div>
          <CommentsList key={refreshKey} threadId={id} />
          {/*<Message
            title="Votre meilleur build médiéval ?"
            meta="BuilderPro31 • 14 juin 2025 "
            excerpt="Montrez vos châteaux, villages ou forteresses médiévales. Screens, seeds, ressources pack... Tout est bon à partager !"
          />
          <Message
            title="[Guide] Bien débuter en Redstone"
            meta="Posté par RedstonerFR • 13 juin 2025 "
            excerpt="Petit tuto pour ceux qui veulent comprendre les bases : portes logiques, systèmes simples, circuits d'automatisation..."
          />
          <Message
            title="Serveur survie - Recherche joueurs"
            meta="Posté par AlexCraft • 12 juin 2025 "
            excerpt="On lance un petit serveur vanilla avec quelques plugins qualité de vie. Ambiance chill, 18+, whitelist !"
          />
          <Message
            title="Comment vaincre le Warden ?"
            meta="Posté par DarkExplorer • 11 juin 2025 "
            excerpt="J’ai essayé 4 fois… impossible. Vous avez des astuces ? Armure, potions, stratégie ? Je prends tout !"
          />*/}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-5 bg-[#f0f0f0] text-[#888] w-full h-[5%]">
        Forum Minecraft &copy; 2025
      </footer>
    </div>
  );
}

// Composant Thread pour un sujet du forum
function Message({ title, meta, excerpt }) {
  return (
    <div className="thread border-4 border-black p-3 text-[#000000] relative mb-6 ml-60 mr-60">
      <div className="thread-meta text-[30px] mb-2 font-bold">
        {meta}
      </div>
      <div className="thread-excerpt text-[25px] mb-2 drop-shadow">
        {excerpt}
      </div>
      {/* Actions (exemple) */}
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
  );
}
