// src/Navbar.jsx
import React, { useState } from "react";
import "./index.css";

export default function Navbar({ onShowPriceProducts, onShowContact }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleClickPriceProducts = () => {
    if (onShowPriceProducts) onShowPriceProducts();
    setMenuOpen(false);
  };

  const handleClickContact = () => {
    if (onShowContact) onShowContact();
    setMenuOpen(false);
  };

  return (
    <header className="nav-root">
      {/* Left logo */}
      <div className="nav-logo">ZyCraft 3D</div>

      {/* Right side actions */}
      <div className="nav-actions">
        {/* Desktop buttons */}
        <button
          className="nav-btn nav-desktop-only"
          onClick={handleClickContact}
        >
          Contact
        </button>

        <button
          className="nav-btn nav-desktop-only"
          onClick={handleClickPriceProducts}
        >
          Price &amp; Products
        </button>

        {/* Mobile 3-dot button */}
        <button
          className="nav-dot-btn nav-mobile-only"
          onClick={() => setMenuOpen((o) => !o)}
        >
          ⋮
        </button>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div className="nav-mobile-menu">
            <button onClick={handleClickPriceProducts}>
              Price &amp; Products
            </button>
            <button onClick={handleClickContact}>Contact Us</button>
          </div>
        )}
      </div>
    </header>
  );
}
