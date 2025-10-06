import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header>
      <nav className="navbar  rounded-boxs flex bg-base-100 px-4">
        <div className="flex-1 px-2 mx-2 font-bold text-lg">Renting App</div>

        <div className="flex-none hidden md:block">
          <ul className="menu menu-horizontal flex items-stretch px-1 space-x-2">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/renting">Renting</Link>
            </li>
          </ul>
        </div>

        <div className="flex-none md:hidden block ">
          <Menu onClick={toggleMenu} className="position-relative" />
          {menuOpen && (
            <ul className="position-absolute z-[999] bg-gray-900 shadow-lg rounded-md mt-2 p-4 mr-0 -ml-20">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/renting">Renting</Link>
              </li>
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
