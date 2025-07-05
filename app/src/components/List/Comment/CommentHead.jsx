import { useState } from "react"
import { getAuth } from "firebase/auth";

import { addComment } from "../../../Backend/Comment/CrudComments";

import IconFeather from "../../../assets/img/HomePage/Icon/feather.png"; // Ajuste ce chemin si besoin

export default function CommentHead({
  isProfile,
  dateFilter,
  setDateFilter,
  categoryFilter,
  setCategoryFilter,
  threadId, // 🔥 Ajoute ceci
}) {
    const [newContent, setNewContent] = useState("");
    const user = getAuth().currentUser;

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
            await addComment(threadId, comment);
            setNewContent("");
          } catch (err) {
            alert("Erreur ajout commentaire ❌");
          }
    };
  return (
    <>
        <div className="ml-40 mr-60 py-3">
          <div className="px-2 flex justify-between items-center text-sm rounded ml-8">
            <h2 className="font-bold flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-2 py-2 text-[27px]">
              {!isProfile ? "Mes" : "Les"} Commentaires
            </h2>
            <div className="font-bold flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[15px]">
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
              {!isProfile ? "" : (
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
              ) }
            </div>
          </div>

          {/* Zone de commentaire */}
          {!isProfile ? (
          <div className="p-4 ml-8">
            <textarea
              className="w-full border border-gray-500 rounded p-2 text-black"
              rows={2}
              placeholder="Écris un commentaire..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
            />
            <button
              onClick={handleAddComment}
              className="flex bg-[#C2C2C2] text-[#323232] text-center border-2 border-black rounded pl-2 pr-1 pt-[4px] text-[17px] font-semibold mt-2"
            >
              Publier{" "}
              <img
                src={IconFeather}
                alt="Répondre"
                className="w-[29px] h-[29px] translate-y-[-3px]"
              />
            </button>
          </div> 
          ) : "" }
        </div>
      {/*
        <div className="p-2 flex justify-between items-center text-sm rounded">
          <h2 className="font-bold flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[27px]">
            Mes posts
          </h2>
          <div className="font-bold flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[15px]">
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
      )}*/}
    </>
  );
}
