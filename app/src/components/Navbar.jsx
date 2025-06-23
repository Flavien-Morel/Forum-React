import React from "react";

import logo from "../assets/img/Components/Logo.png";
import Banner from "../assets/img/Components/Green NavBar.png";

const Navbar = () =>{
    return (
        <header
          className="flex items-center justify-between h-[109px] bg-cover px-[1%] w-full"
          style={{ backgroundImage: `url('${Banner}')` 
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
                  href="/"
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
    );
}


export default Navbar;