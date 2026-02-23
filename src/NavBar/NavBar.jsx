import { useEffect, useState } from "react";
import { BiSolidMoon, BiSolidSun } from "react-icons/bi";
import { TbMenu3, TbMenu4 } from "react-icons/tb";
import { NavLink } from "react-router";
import { NavLinks } from "../Data/Data";
import ResponsiveNavBar from "./ResponsiveNavBar";

export default function NavBar({ theme, setTheme }) {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50 bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/20 rounded-2xl px-8 py-4 flex justify-between items-center shadow-2xl">
      <div className="text-2xl font-black text-white tracking-tighter">
        {" "}
        L'Elixir <span className="text-app-accent">Lacté</span>
      </div>
      <div className="flex items-center gap-8 text-white font-bold text-sm uppercase tracking-widest">
        <div className="hidden md:flex gap-8">
          {NavLinks.map((link, index) => (
            <NavLink
              key={index}
              className={({ isActive }) =>
                isActive ? "active-nav-link-new nav-link-new" : "nav-link-new"
              }
              to={link.path}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
        <button className="bg-white/20 p-2 rounded-full hover:bg-app-accent transition-all">
          {showMenu ? (
            <TbMenu3
              className="size-8 md:hidden"
              onClick={() => setShowMenu(false)}
            />
          ) : (
            <TbMenu4
              className="size-8 md:hidden"
              onClick={() => setShowMenu(true)}
            />
          )}
          {showMenu && <ResponsiveNavBar />}
        </button>
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="bg-white/20 p-2 rounded-full hover:bg-app-accent transition-all"
        >
          {/* Dark Mode Icons */}
          {theme === "dark" ? (
            <BiSolidSun
              className="text-2xl"
              onClick={() => setTheme("light")}
            />
          ) : (
            <BiSolidMoon
              className="text-2xl"
              onClick={() => setTheme("dark")}
            />
          )}
        </button>
      </div>
    </nav>
  );
}
