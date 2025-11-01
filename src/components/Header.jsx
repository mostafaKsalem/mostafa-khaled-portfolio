import { MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

function Header() {
  const navItems = [
    { id: "1", name: "HOME", to: "#home" },
    { id: "2", name: "ABOUT", to: "#about" },
    { id: "3", name: "PROJECTS", to: "#projects" },
    { id: "4", name: "CONTACT", to: "#contact" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  function onClickHome() {
    window.scrollTo({ top: 0 });
  }

  return (
    <div className=" sticky top-0 z-50  bg-black/40 backdrop-blur-sm">
      <header className="flex p-2 h-14 rounded-b-xl justify-between px-4 md:px-10 lg:px-20 items-center  shadow-md text-primary  ">
        {/* Logo */}
        <NavLink
          className="flex gap-2 px-6 mr-2 md:mr-2 lg:mr-0 uppercase font-bold"
          to="/"
          onClick={onClickHome}
        >
          <h2 className="text-2xl">Mostafa</h2>
          <p className="text-secondary text-2xl">Khaled</p>
        </NavLink>

        {/* Menu Button */}
        <button className="md:hidden" onClick={toggleMenu}>
          {isMenuOpen ? <X size={32} /> : <MenuIcon size={32} />}
        </button>

        {/* Nav Bar*/}
        <ul className="hidden md:flex gap-4 mt-4 sm:mt-0 md:mt-0 lg:mt-0 sm:gap-16 md:gap-16 lg:gap-16">
          {navItems.map((item) => (
            <li key={item.id}>
              <HashLink
                fast
                to={item.to}
                className="transition-all duration-200 hover:opacity-70"
              >
                {item.name}
              </HashLink>
            </li>
          ))}
        </ul>
      </header>

      {/* Menu on small screens */}

      {isMenuOpen && (
        <ul className="md:hidden text-wite absolute right-2 mt-2 flex flex-col gap-4 bg-primary/80 p-4 rounded-b-xl z-50">
          {navItems.map((item) => (
            <li key={item.id}>
              <HashLink
                smooth
                to={item.to}
                className="transition-all duration-200 hover:opacity-70"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </HashLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Header;
