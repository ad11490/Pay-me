
import React, { useState } from "react";
import Logo from "../Assets/Logo.png"; // Replace with actual logo
import "../Styles/Header.css";
import "../Styles/utility.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header>
      <nav>
        <ul id="head-ul" className="items-align">
          <div className="logo">
            <img id="headlogo" src={Logo} alt="PayMe Logo" />
          </div>
          
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle mobile menu"
          >
            ☰
          </button>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="navlists">
              <a className="navlinks" href="#" onClick={() => setIsMenuOpen(false)}>
                Home
              </a>
            </li>
            <li className="navlists blockchain-nav">
              <a className="navlinks" href="#">
                Blockchain
              </a>
              <ul id="blc-ul">
                <li className="blc-sub-links">
                  <a href="#" onClick={() => setIsMenuOpen(false)}>Transactions</a>
                </li>
                <li className="blc-sub-links">
                  <a href="#" onClick={() => setIsMenuOpen(false)}>Pending Transactions</a>
                </li>
                <li className="blc-sub-links">
                  <a href="#" onClick={() => setIsMenuOpen(false)}>Blocks</a>
                </li>
                <li className="blc-sub-links">
                  <a href="#" onClick={() => setIsMenuOpen(false)}>Account</a>
                </li>
              </ul>
            </li>
            <li className="navlists">
              <a className="navlinks" href="#" onClick={() => setIsMenuOpen(false)}>
                Resources
              </a>
            </li>
            <li className="navlists">
              <a className="navlinks" href="#" onClick={() => setIsMenuOpen(false)}>
                Stats
              </a>
            </li>
            <input 
              id="search-bar" 
              type="text" 
              placeholder="search /blocks/txn"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </ul>
      </nav>
    </header>
  );
};

export default Header;