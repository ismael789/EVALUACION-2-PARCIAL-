import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
// ThemeMenu removed per user request to disable dark/theme switching
import logo from "../assets/logo.png";
import { FaShoppingCart, FaSignOutAlt } from 'react-icons/fa';

export default function Navbar() {
  const { totalItems, toggleCart } = useCart();
  const { user, logout, isAuthenticated, isAdmin, isClient } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [navSearch, setNavSearch] = useState("");

  const handleNavSearch = (e) => {
    e.preventDefault();
    if (navSearch.trim()) {
      navigate(`/libros?search=${encodeURIComponent(navSearch.trim())}`);
      setNavSearch("");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <header className="sticky top-0 z-40 w-full">
        <div className="w-full" style={{ background: "linear-gradient(90deg,#0ea5a4 0%, #06b6d4 50%, #10b981 100%)" }}>
          <div className="w-full h-16 flex items-center justify-between gap-4 px-0">
          {/* Logo */}
          <Link
            to={isAdmin ? "/admin/dashboard" : isClient ? "/client/dashboard" : "/home"}
            className="flex items-center gap-3 group cursor-pointer select-none flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <div
                <FaShoppingCart className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                
                {totalItems > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center w-5 h-5 text-[0.65rem] font-bold text-white rounded-full shadow-lg"
                    style={{ background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)" }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>
            )}

            {isAuthenticated ? (
              <div className="flex items-center gap-3 ml-2 pl-2 border-l border-white/10">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-white">{user?.name}</p>
                  <p className="text-xs text-white/80">{isAdmin ? "Administrador" : "Cliente"}</p>
                </div>
                <button onClick={handleLogout} className="p-2.5 rounded-xl text-white hover:text-white/90 hover:bg-red-500/10 transition-all duration-300" aria-label="Cerrar sesión">
                    <FaSignOutAlt className="w-6 h-6" />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="px-4 py-2 rounded-lg bg-amber-400 text-gray-900 hover:bg-amber-300 transition-all duration-300 font-semibold text-sm">
                Acceder
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
