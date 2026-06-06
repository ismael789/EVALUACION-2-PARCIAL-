import { Link, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

export default function ClientLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    {
      label: "Dashboard",
      path: "/client/dashboard",
      icon: "",
    },
    {
      label: "Mi Perfil",
      path: "/client/profile",
      icon: "",
    },
    {
      label: "Mis Compras",
      path: "/client/orders",
      icon: "",
    },
    {
      label: "Favoritos",
      path: "/client/favorites",
      icon: "",
    },
    {
      label: "Estado de Pedidos",
      path: "/client/order-status",
      icon: "",
    },
    {
      label: "Mis Reseñas",
      path: "/client/reviews",
      icon: "",
    },
    {
      label: "Configuración",
      path: "/client/settings",
      icon: "",
    },
  ];

  const isActive = (path) => location.pathname === path;

  const SidebarContent = () => (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-8">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background:
              "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
          }}
        >
          {" "}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-gray-800 truncate">
            {user?.name || "Cliente"}
          </p>
          <p className="text-xs text-gray-500 truncate">{user?.email}</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
              isActive(item.path)
                ? "bg-indigo-100 text-indigo-700 font-semibold"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Logout Button */}
      <button
        onClick={() => {
          logout();
          window.location.href = "/auth";
        }}
        className="w-full mt-8 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-semibold"
      >
        Cerrar Sesión
      </button>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — desktop: static; mobile: slide-over */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-40 overflow-y-auto transition-transform duration-300
          lg:static lg:translate-x-0 lg:block lg:flex-shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <div className="bg-white shadow-sm sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
            {/* Hamburger for mobile */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menú"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <Link
              to="/home"
              className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {" "}
              <span className="font-semibold text-sm sm:text-base">Librería Digital</span>
            </Link>
            <div className="text-sm text-gray-500 hidden sm:block">
              Panel de Cliente
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
