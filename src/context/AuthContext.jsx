import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = ({ role, name, email = "", phone = "" }) => {
    const userData = {
      role,
      name: name || (role === "admin" ? "Administrador" : "Cliente"),
      email,
      phone,
      loginDate: new Date().toISOString(),
    };
    if (role === "client") {
      userData.favorites = [];
      userData.purchaseHistory = [];
      userData.reviews = [];
    }
    setUser(userData);
  };

  const logout = () => setUser(null);

  const register = ({ name, email = "", phone = "", password = "" }) => {
    // Solo clientes pueden registrarse
    const userData = {
      role: "client",
      name: name || "Cliente",
      email,
      phone,
      password,
      registrationDate: new Date().toISOString(),
      favorites: [],
      purchaseHistory: [],
      reviews: [],
    };
    setUser(userData);
    return true;
  };

  const isAuthenticated = !!user;
  const isAdmin = user?.role === "admin";
  const isClient = user?.role === "client";

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated,
        isAdmin,
        isClient,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
