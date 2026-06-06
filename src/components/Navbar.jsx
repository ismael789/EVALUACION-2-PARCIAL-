import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

export default function Navbar() {
  const { totalItems, toggleCart } = useCart();
  const { user, logout, isAuthenticated, isAdmin, isClient } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  // Breadcrumbs para clientes y no autenticados
  const clientBreadcrumbs = [
    { icon: "", label: "Inicio", path: "/home" },
    { icon: "", label: "Libros", path: "/libros" },
    { icon: "", label: "Acerca", path: "/acerca" },
    { icon: "", label: "Contactos", path: "/contactos" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Main Navbar */}
      <div
        className="w-full backdrop-blur-xl border-b border-white/20"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #0ea5a4 45%, #10b981 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to={isAdmin ? "/admin/dashboard" : isClient ? "/client/dashboard" : "/home"}
            className="flex items-center gap-3 group cursor-pointer select-none flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
              style={{
                background: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
              }}
            >
              <img
                src={logo}
                alt="Icono de la biblioteca"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-serif font-bold text-lg text-white tracking-tight leading-tight">
                Librería Digital
              </span>
              <span className="text-[0.6rem] uppercase tracking-[0.25em] text-indigo-300 font-medium">
                Tu mundo en libros
              </span>
            </div>
          </Link>

          {/* Breadcrumbs Center (solo para clientes y no autenticados) */}
          {!isAdmin && (
            <div className="flex-1 flex justify-center">
              <nav className="hidden md:flex items-center gap-2 overflow-x-auto">
                {clientBreadcrumbs.map((crumb, index) => (
                  <div key={index} className="flex items-center gap-1 flex-shrink-0">
                    {index > 0 && (
                      <span className="text-white/40 mx-0.5">/</span>
                    )}
                    <Link
                      to={crumb.path}
                      className="flex items-center gap-1 text-white/70 hover:text-amber-300 px-2.5 py-1.5 rounded-lg transition-all duration-300 hover:bg-white/10 text-sm whitespace-nowrap"
                    >
                      <span className="hidden sm:inline">{crumb.label}</span>
                    </Link>
                  </div>
                ))}
              </nav>
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Mobile menu button — includes its own dropdown panel */}
            <MobileMenuButton clientBreadcrumbs={clientBreadcrumbs} isAdmin={isAdmin} />

            {/* Cart Button (solo para clientes no admin) */}
            {!isAdmin && (
              <button
                onClick={toggleCart}
                className="relative group p-2.5 rounded-xl text-indigo-200 hover:text-white hover:bg-white/10 transition-all duration-300 flex-shrink-0"
                aria-label="Abrir carrito"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6 transition-transform duration-300 group-hover:scale-110"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                  />
                </svg>
                {totalItems > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center w-5 h-5 text-[0.65rem] font-bold text-indigo-900 rounded-full shadow-lg animate-bounce"
                    style={{
                      background:
                        "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                      animationDuration: "1.5s",
                      animationIterationCount: "3",
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="flex items-center gap-3 ml-2 pl-2 border-l border-white/20">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold text-white">
                    {user?.name}
                  </p>
                  <p className="text-xs text-indigo-300">
                    {isAdmin ? "Administrador" : "Cliente"}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2.5 rounded-xl text-indigo-200 hover:text-white hover:bg-red-500/20 transition-all duration-300"
                  aria-label="Cerrar sesión"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3h15"
                    />
                  </svg>
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-2 rounded-lg bg-amber-400 text-indigo-900 hover:bg-amber-300 transition-all duration-300 font-semibold text-sm"
              >
                Acceder
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileMenuButton({ clientBreadcrumbs, isAdmin }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setOpen((s) => !s)}
        className="p-2.5 rounded-md text-white/90 hover:bg-white/10"
        aria-label="Abrir menú"
        aria-expanded={open}
      >
        {open ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="fixed left-0 right-0 top-16 z-50 px-4 pb-4 pt-2"
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #0ea5a4 45%, #10b981 100%)",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {!isAdmin && (
            <nav className="flex flex-col gap-1">
              {clientBreadcrumbs.map((crumb, idx) => (
                <Link
                  key={idx}
                  to={crumb.path}
                  onClick={() => setOpen(false)}
                  className="text-white/80 hover:text-amber-300 hover:bg-white/10 px-4 py-2.5 rounded-lg transition-all text-sm font-medium"
                >
                  {crumb.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
