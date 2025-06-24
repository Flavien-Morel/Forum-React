import React, { useState } from 'react';
import Navbar from "../components/Navbar";

// Exemple d'import d'image (à adapter selon votre structure)
import Backround from "../assets/img/Components/Backround.png";
import BackroundProfile from "../assets/img/ProfilePage/Top_Craft.png";
import BackroundPostEdit from "../assets/img/ProfilePage/smithing_table_side.png";
import BackroundPost from "../assets/img/HomePage/BackroundPost.png";
import BackroundThreads from "../assets/img/ThreadPage/BackroundThread.png";
import BackroundInfo from "../assets/img/HomePage/BackroundInfo.webp";

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";

export default function Profile() {
  const [dateFilter, setDateFilter] = useState('recent');
  const [categoryFilter, setCategoryFilter] = useState('');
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
      <Navbar user={null} />

      {/* Post + Profile */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 p-4 w-full">
        <div className="p-4 rounded-lg bg-cover bg-center bg-no-repeat border-4 border-black"
             style={{ imageRendering: "crisp-edges",
             backgroundImage: `url('${BackroundPostEdit}')`
             }}
        >
            <h2 className="font-bold  flex items-center bg-[#C2C2C2] text-[#323232] border-4 border-black rounded-lg pl-1 mb-3 text-[25px] w-[21%]">Crée un post</h2>

            <div className="flex gap-4 mb-4">
              <div className="w-20 h-20 rounded-xl text-[#323232] border border-black bg-[#8A8A8A] flex items-center justify-center text-2xl">
                +
              </div>

              <div className="flex flex-col flex-1 gap-2">
                <input
                  type="text"
                  placeholder="Titre"
                  className="bg-[#8A8A8A] text-[#323232] rounded-full px-4 py-2 border border-black"
                />
                <input
                  type="text"
                  placeholder="Catégorie"
                  className="bg-[#8A8A8A] text-[#323232] rounded-full px-4 py-2 border border-black"
                />
              </div>
            </div>

            <textarea
              className="w-full h-40 bg-[#8A8A8A] text-[#323232] rounded-2xl p-4 border border-black resize-none mb-4"
              placeholder="Contenu"
            />

            <button className="w-full bg-gray-300 text-[#323232] text-[30px] py-2 rounded-xl border border-black hover:bg-gray-200 transition font-regular text-lg">
              Publier
            </button>
          {/*<h2 className="text-xl font-bold mb-2">Crée un post</h2>

          <div className="w-[100px] h-[100px] flex items-center justify-center">
              <label for="file-input" classNamr="w-full h-full bg-[#f0f0f0] border-2 border-dashed border-[#ccc] flex items-center justify-center text-[30px] font-bold text-[#666] cursor-pointer rounded-[10px] overflow-hidden relative">
                  <span>+</span>
              </label>
              <input type="file" id="file-input" accept="image/*" />
          </div>

          <input type="text" placeholder="Titre" className="w-full mb-2 p-2 bg-neutral-800 rounded" />
          <input type="text" placeholder="Catégorie" className="w-full mb-2 p-2 bg-neutral-800 rounded" />
          <textarea placeholder="Contenu" className="w-full h-24 p-2 bg-neutral-800 rounded mb-2"></textarea>
          <button className="w-full bg-green-600 hover:bg-green-700 p-2 rounded">Publier</button>*/}
        </div>

        <div className="p-4 rounded-lg bg-cover bg-center bg-no-repeat border-4 border-black"
             style={{ imageRendering: "crisp-edges",
             backgroundImage: `url('${BackroundProfile}')`
             }}
        >
            <h2 className="font-bold  flex items-center bg-[#C2C2C2] text-[#323232] border-4 border-black rounded-lg pl-1 mb-3 text-[25px] w-[16%]">
              Mon profil
            </h2>
            <div className="flex gap-4 w-full">
            <div className="w-20 h-20 mb-6 rounded-xl border border-black bg-[#8A8A8A] text-[#323232] flex items-center justify-center text-2xl">
              +
            </div>

            {/* Pseudo */}
            <div className="text-left ml-16 w-[84%]">
              <div className="bg-[#C2C2C2] text-[#323232] px-4 py-2 rounded-xl border border-black mb-2">
                Pseudo : flavduS0
              </div>
              <button className="bg-[#8A8A8A] text-[#323232] px-4 py-1 rounded-full border border-black hover:bg-gray-400 transition">
                Modifier
              </button>
            </div>
            </div>

            {/* Email */}
            <div className="mb-4 text-left ml-40">
              <div className="bg-[#C2C2C2] text-[#323232] px-4 py-2 rounded-xl border border-black mb-2">
                Email : flavduS0@gmail.com
              </div>
              <button className="bg-[#8A8A8A] text-[#323232] px-4 py-1 rounded-full border border-black hover:bg-gray-400 transition">
                Modifier
              </button>
            </div>

            {/* Mot de passe */}
            <div className="mb-6 text-left ml-40">
              <div className="bg-[#C2C2C2] text-[#323232] px-4 py-2 rounded-xl border border-black mb-2">
                Mot de passe
              </div>
              <button className="bg-[#8A8A8A] text-[#323232] px-4 py-1 rounded-full border border-black hover:bg-gray-400 transition">
                Modifier
              </button>
            </div>
            

            {/* Déconnexion */}
            <button className="bg-[#C2C2C2] text-[#323232] px-6 py-2 rounded-xl border border-black hover:bg-gray-200 transition">
              Se déconnecter
            </button>
          
          {/*<h2 className="text-xl font-bold mb-2">Mon profil</h2>
          <div className="space-y-2">
            <p>Pseudo : Rendu50</p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-sm">Modifier</button>
            <p>Email : Rendu50@gmail.com</p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-sm">Modifier</button>
            <p>Mot de passe</p>
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-sm">Modifier</button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded text-sm">Se déconnecter</button>
          </div>*/}
        </div>
      </section>

      {/* Mes posts */}
    <section className="p-4 m-4 w-full rounded-lg bg-cover bg-no-repeat border-4 border-black"
         style={{ imageRendering: "crisp-edges",
         backgroundImage: `url('${BackroundPost}')`
         }}
    >
        <div className="p-2 flex justify-between items-center text-sm rounded">
          <h2 className="font-bold  flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[27px]">
            Mes posts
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
                    <option value="recent">Plus récent</option>
                    <option value="ancien">Plus ancien</option>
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
        <Thread
            title="Votre meilleur build médiéval ?"
            meta="Posté par BuilderPro31 • 14 juin 2025 "
            excerpt="Montrez vos châteaux, villages ou forteresses médiévales. Screens, seeds, ressources pack... Tout est bon à partager !"
          />
        <Thread
          title="[Guide] Bien débuter en Redstone"
          meta="Posté par RedstonerFR • 13 juin 2025 "
          excerpt="Petit tuto pour ceux qui veulent comprendre les bases : portes logiques, systèmes simples, circuits d'automatisation..."
        />
      </section>

      {/* Mes commentaires */}
      <main
        className="w-[99%] mx-auto px-2 ml-6 rounded-lg pt-20 pb-28 p-4 w-full"
        style={{ imageRendering: "crisp-edges",
                 backgroundImage: `url(${BackroundThreads})`,
                  backgroundSize: "100% 100%"
         }}
      >
        <div className="flex justify-between items-center text-sm rounded mb-6 ml-60 mr-60">
            <h2 className="font-bold  flex items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[27px]">Mes commentaires</h2>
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
                    <option value="recent">Plus récent</option>
                    <option value="ancien">Plus ancien</option>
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
          <Message
            meta="BuilderPro31 • 14 juin 2025 "
            excerpt="Montrez vos châteaux, villages ou forteresses médiévales. Screens, seeds, ressources pack... Tout est bon à partager !"
          />
          <Message
            meta="Posté par RedstonerFR • 13 juin 2025 "
            excerpt="Petit tuto pour ceux qui veulent comprendre les bases : portes logiques, systèmes simples, circuits d'automatisation..."
          />
          <Message
            meta="Posté par AlexCraft • 12 juin 2025 "
            excerpt="On lance un petit serveur vanilla avec quelques plugins qualité de vie. Ambiance chill, 18+, whitelist !"
          />
          <Message
            meta="Posté par DarkExplorer • 11 juin 2025 "
            excerpt="J’ai essayé 4 fois… impossible. Vous avez des astuces ? Armure, potions, stratégie ? Je prends tout !"
          />
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 text-center p-2 text-xs w-full">
        <p>Supprimer définitivement mon compte</p>
        <p className="mt-1">2025 Traveloung - Tous droits réservés</p>
      </footer>
    </div>
  );
}

// Composant Thread pour un sujet du forum
function Message({meta, excerpt }) {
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

// Composant Thread pour un sujet du forum
function Thread({ title, meta, excerpt }) {
  return (
    <div
    className="thread-backround border-4 border-black bg-cover bg-center rounded-lg shadow-lg px-4 pt-6 mb-3"
    style={{ imageRendering: "crisp-edges",
             backgroundImage: `url('${BackroundInfo}')`
    }}>

      <div className="thread border-4 border-black p-3 rounded-lg font-bold bg-[#A09172aa] text-[#cfcfcf] relative mb-6">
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
          {title}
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
          {meta}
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
    </div>
  );
}