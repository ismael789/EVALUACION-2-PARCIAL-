import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

// Components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Carrito from "./components/Carrito.jsx";

// Public Pages
import Acerca from "./Acerca.jsx";
import Contactos from "./Contactos.jsx";
import Home from "./Home.jsx";
import Libros from "./Libros.jsx";

// Auth Pages
import AuthSelection from "./pages/auth/AuthSelection.jsx";
import LoginAdmin from "./pages/auth/LoginAdmin.jsx";
import LoginClient from "./pages/auth/LoginClient.jsx";
import RegisterClient from "./pages/auth/RegisterClient.jsx";

// Client Pages
import ClientLayout from "./pages/client/ClientLayout.jsx";
import ClientDashboard from "./pages/client/ClientDashboard.jsx";
import Profile from "./pages/client/Profile.jsx";
import OrderHistory from "./pages/client/OrderHistory.jsx";
import Favorites from "./pages/client/Favorites.jsx";
import OrderStatus from "./pages/client/OrderStatus.jsx";
import Reviews from "./pages/client/Reviews.jsx";
import AccountSettings from "./pages/client/AccountSettings.jsx";

// Admin Pages
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import BooksManagement from "./pages/admin/BooksManagement.jsx";
import CategoryManagement from "./pages/admin/CategoryManagement.jsx";
import UserManagement from "./pages/admin/UserManagement.jsx";
import OrderManagement from "./pages/admin/OrderManagement.jsx";
import InventoryControl from "./pages/admin/InventoryControl.jsx";
import Reports from "./pages/admin/Reports.jsx";

// Protected Route Component
function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated || !user) {
    return <Navigate replace to="/auth" />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate replace to={user.role === "admin" ? "/admin/dashboard" : "/client/dashboard"} />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Default redirect */}
      <Route path="/" element={<Navigate replace to="/home" />} />

      {/* Public Pages */}
      <Route path="/home" element={<Home />} />
      <Route path="/libros" element={<Libros />} />
      <Route path="/acerca" element={<Acerca />} />
      <Route path="/contactos" element={<Contactos />} />

      {/* Authentication Routes */}
      <Route path="/auth" element={<AuthSelection />} />
      <Route path="/auth/admin" element={<LoginAdmin />} />
      <Route path="/auth/client" element={<LoginClient />} />
      <Route path="/auth/client/login" element={<LoginClient />} />
      <Route path="/auth/client/register" element={<RegisterClient />} />

      {/* Client Routes */}
      <Route
        path="/client"
        element={
          <ProtectedRoute requiredRole="client">
            <ClientLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="dashboard"
          element={<ClientDashboard />}
        />
        <Route path="profile" element={<Profile />} />
        <Route path="orders" element={<OrderHistory />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="order-status/:orderId?" element={<OrderStatus />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="settings" element={<AccountSettings />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="books" element={<BooksManagement />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="orders" element={<OrderManagement />} />
        <Route path="inventory" element={<InventoryControl />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      {/* 404 Fallback */}
      <Route path="*" element={<Navigate replace to="/home" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
       <BrowserRouter basename="/ismael_salazar/">
  <div className="flex flex-col min-h-[100dvh]">
    <Navbar />
    <div className="flex-grow">
      <AppRoutes />
    </div>
    <Footer />
    <Carrito />
  </div>
</BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}