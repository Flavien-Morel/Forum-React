import React, { useState, Suspense } from "react";
import Navbar from "../components/Navbar";
const ThreadList = React.lazy(() => import('../components/List/ThreadList'));

// Exemple d'import d'image (à adapter selon votre structure)
import Backround from "../assets/img/Components/Backround.webp";
import BackroundHeader from "../assets/img/HomePage/BackroundHeader.webp";
import BackroundPost from "../assets/img/HomePage/BackroundPost.webp";
import BackroundInfo from "../assets/img/HomePage/BackroundInfo.webp";
import Creeper from "../assets/img/HomePage/Creeper.webp";

import IconBook from "../assets/img/HomePage/Icon/book.webp";
import IconXp from "../assets/img/HomePage/Icon/xp.webp";
import IconFeather from "../assets/img/HomePage/Icon/feather.webp";
import IconBotelxp from "../assets/img/HomePage/Icon/botel-xp.webp";

export default function Home() {
  const [categoryFilter, setCategoryFilter] = useState("null")
  const [dateFilter, setDateFilter] = useState("desc")
  const [search, setSearch] = useState("")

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
        className="flex items-center justify-center min-h-[220px] bg-cover bg-center bg-no-repeat border-4 border-black rounded-2xl mx-[10vw] my-20 p-3 max-w-[90vw] w-full"
        style={{ imageRendering: "pixelated",
                 backgroundImage: `url('${BackroundHeader}')`
         }}
      >
        <div className="conteneur-craft bg-[#C2C2C2] border-4 border-black rounded-xl px-5 py-0 text-center max-w-[630px] min-w-[320px] mx-auto">
          <h2 className="text-[43px] font-bold font-pixelify text-[#323232] tracking-wider mb-2">
            Bienvenue sur Mineafo
          </h2>
          <p className="text-[24px] text-[#323232] my-2 mx-2 font-semibold">
            La communauté Minecraft francophone qui rassemble tous les joueurs : build, redstone, survie, créatif, mods et bien plus !
          </p>
          <a
            href="#"
            className="inline-block bg-[#b3b3b3] text-[#323232] font-semibold text-[26px] px-10 py-3 mb-3 border-4 border-[#222] rounded-lg mt-2 shadow transition hover:bg-[#a0a0a0]"
          >
            Rejoindre la communauté
          </a>
        </div>
      </section>

      {/* Main */}
      <main
        className="w-[75%] mx-auto p-5 mb-10 bg-cover bg-center rounded-lg border-4 border-[#333]"
        style={{ imageRendering: "pixelated",
                 backgroundImage: `url('${BackroundPost}')`
         }}
      >
        <h2 className="w-[36%] mx-auto text-center bg-[#C6C6C6] text-[#3F3F3F] rounded-lg text-[33px] tracking-wide border-4 border-[#3F3F3F] font-pixelify mb-5">
          Derniers sujets du forum
        </h2>
          <div className="font-bold flex justify-between items-center bg-[#C2C2C2] text-[#000] border-4 border-black rounded-lg px-1 py-1 text-[15px]">
            <div className="flex">
              <label className="font-medium mb-1">
                  Recherche :
                <textarea
                  className="w-full bg-[#8A8A8A] text-[#323232] rounded-2xl px-4 py-2 border border-black resize-none"
                  placeholder="Recherche"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
            </div>
            <div className="flex items-center">
              <div>
                <label htmlFor="filter-date" className="font-medium mb-1">
                  Filtrer par date :
                </label>
                <select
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
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="border-black border-2 rounded-[15px] px-2 py-1 mx-2 bg-[#8A8A8A]"
                >
                  <option value="null">Catégorie</option>
                  <option value="Survie">Survie</option>
                  <option value="Créatif">Créatif</option>
                  <option value="Aventure">Aventure</option>
                  <option value="Hardcore">Hardcore</option>
                  <option value="Minijeux">Minijeux</option>
                  <option value="Serveur">Serveur</option>
                </select>
              </div>
            </div>
          </div>
          {/* Exemple de thread */}
          <Suspense fallback={<div>Chargement...</div>}>
            <ThreadList 
              dateFilter={dateFilter}
              categoryFilter={categoryFilter}
              search={search}
              threadsLimit={5} // Récupère seulement 10 threads
            />
          </Suspense>
      </main>

      {/*Info Utiles */}
      <aside
        className="w-[350px] p-4 rounded-tl-lg shadow-lg text-white w-1/4 border-4 border-black"
        style={{ backgroundImage: `url('${BackroundInfo}')`,
        }}
      >
        <div className="box bg-[#212121] rounded-lg mb-6 p-0 border-4 border-[#565656] overflow-hidden">
          <div className="box-header flex items-center bg-[#212121] px-2 py-1 border-b-4 border-[#565656]">
            <img src={IconBook} alt="Book Icon" className="w-[40px] h-[40px] mr-2"/>
            <span className="box-title text-[#ffe600] text-[30px] font-bold tracking-wide font-pixelify">
              Infos utiles
            </span>
          </div>
          <ul className="box-list list-none m-0 p-2 bg-none">
            <li className="text-white text-[16px] font-bold mb-3">
              Règlement du forum
            </li>
            <li className="text-white text-[16px] font-bold mb-3">
              Présentation de la communauté
            </li>
            <li className="text-white text-[16px] font-bold mb-3">
              Téléchargements utiles
            </li>
            <li className="text-white text-[16px] font-bold mb-3">
              Règlement du forum
            </li>
            <li className="text-white text-[16px] font-bold mb-0">
              Tutoriels et guides
            </li>
            
          </ul>
        </div>
        {/* Stat */}
        <div className="box bg-[#212121] rounded-lg mb-6 p-0 border-4 border-[#565656] overflow-hidden">
          <div className="box-header flex items-center bg-[#212121] px-2 py-1 border-b-4 border-[#565656]">
            <img src={IconBotelxp} alt="Xp Icon"  className="w-[40px] h-[40px] mr-2"/>
            <span className="box-title text-[#ffe600] text-[30px] font-bold tracking-wide">
              Stats
            </span>
          </div>
          <ul className="box-list list-none m-0 p-2 bg-none">
            <li className="text-white text-[16px] font-bold mb-3">
              🧵 4 sujets actifs
            </li>
            <li className="text-white text-[16px] font-bold mb-3">
              👥 123 membres
            </li>
            <li className="text-white text-[16px] font-bold mb-0">
              🕓 Dernière activité : il y a 10 min
            </li>      
          </ul>
        </div>
        <img
          src={Creeper}
          alt="Creeper"
          className="block mx-auto mt-8 w-[90%] drop-shadow-lg"
        />
      </aside>

      {/* Footer */}
      <footer className="text-center py-5 bg-[#f0f0f0] text-[#888] w-full h-[5%]">
        Forum Minecraft &copy; 2025
      </footer>
    </div>
  );
}
