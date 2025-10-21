import React, { useState } from "react";
import { Menu, Close } from "@mui/icons-material";

interface HeaderProps {
  onTitleClick?: () => void;
  onProductClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onTitleClick, onProductClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const handleProductClick = () => {
    if (onProductClick) {
      onProductClick();
    }
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div
          className="text-lg sm:text-xl font-bold text-purple-800 cursor-pointer"
          onClick={onTitleClick}
        >
          🍇 Дачная Лоза 🍇
        </div>

        {/* Десктоп меню */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <button
            onClick={() => scrollToSection("about")}
            className="hover:text-purple-700 transition"
          >
            О напитке 
          </button>
          <button
            onClick={handleProductClick}
            className="hover:text-purple-700 transition"
          >
            Продукция
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="hover:text-purple-700 transition"
          >
            Контакты
          </button>
        </nav>

        {/* Бургер меню */}
        <button
          className="md:hidden text-purple-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <Close fontSize="large" /> : <Menu fontSize="large" />}
        </button>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg shadow-lg px-4 py-6 flex flex-col space-y-4 text-center">
          <button
            onClick={() => scrollToSection("about")}
            className="text-lg text-green-800 hover:text-purple-700"
          >
            О напитке
          </button>
          <button
            onClick={handleProductClick}
            className="text-lg text-green-800 hover:text-purple-700"
          >
            Продукция
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-lg text-green-800 hover:text-purple-700"
          >
            Контакты
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;