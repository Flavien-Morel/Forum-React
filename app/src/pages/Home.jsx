import React from "react";

// Exemple d'import d'image (à adapter selon votre structure)
import logo from "../assets/img/Components/Logo.png";
import NavBar from "../assets/img/Components/Green NavBar.png";
import Backround from "../assets/img/Components/Backround.png";
import BackroundHeader from "../assets/img/HomePage/BackroundHeader.png";
import BackroundPost from "../assets/img/HomePage/BackroundPost.png";
import BackroundInfo from "../assets/img/HomePage/BackroundInfo.webp";
import Creeper from "../assets/img/HomePage/Creeper.png";

import IconBook from "../assets/img/HomePage/Icon/book.png";
import IconXp from "../assets/img/HomePage/Icon/xp.png";
import IconFeather from "../assets/img/HomePage/Icon/feather.png";
import IconBotelxp from "../assets/img/HomePage/Icon/botel-xp.png";

export default function Home() {
  return (
    <div
      className="min-h-screen text-[#121212] bg-cover flex gap-[2%] flex-wrap content-start"
      style={{
        fontFamily: "'Pixelify SemiBold', Arial, sans-serif",
        backgroundImage: `url('${Backround}')`,
        backgroundSize: "128px 128px",
      }}
    >
      {/* Header */}
      <header
        className="flex items-center justify-between h-[109px] bg-cover px-[1%] w-full"
        style={{ backgroundImage: `url('${NavBar}')` 
                ,backgroundSize: "674px 406px"}}
      >
        <img
          src={logo}
          alt="Logo"
          className="h-[250%] object-contain"
        />
        <nav className="navbar">
          <ul className="flex gap-3 m-0 p-0 list-none text-[#323232] text-[22px] font-semibold">
            <li>
              <a
                href="#"
                className="inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
              >
                Accueil
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
              >
                Forum
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
              >
                Guides
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
              >
                Connexion
              </a>
            </li>
            <li>
              <a
                href="#"
                className="inline-block px-1 py-0 bg-[#C2C2C2] border-4 border-black rounded-lg transition hover:bg-[#C2C2C2]"
              >
                Inscription
              </a>
            </li>
          </ul>
        </nav>
      </header>

      {/* Hero */}
      <section
        className="flex items-center justify-center min-h-[220px] bg-cover bg-center bg-no-repeat border-4 border-black rounded-2xl mx-[10vw] my-20 p-3 max-w-[90vw] w-full"
        style={{ imageRendering: "crisp-edges",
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
        style={{ imageRendering: "crisp-edges",
                 backgroundImage: `url('${BackroundPost}')`
         }}
      >
        <h2 className="w-[36%] mx-auto text-center bg-[#C6C6C6] text-[#3F3F3F] rounded-lg text-[33px] tracking-wide border-4 border-[#3F3F3F] font-pixelify mb-5">
          Derniers sujets du forum
        </h2>
          {/* Exemple de thread */}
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
          <Thread
            title="Serveur survie - Recherche joueurs"
            meta="Posté par AlexCraft • 12 juin 2025 "
            excerpt="On lance un petit serveur vanilla avec quelques plugins qualité de vie. Ambiance chill, 18+, whitelist !"
          />
          <Thread
            title="Comment vaincre le Warden ?"
            meta="Posté par DarkExplorer • 11 juin 2025 "
            excerpt="J’ai essayé 4 fois… impossible. Vous avez des astuces ? Armure, potions, stratégie ? Je prends tout !"
          />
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
