import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const getInitialAuth = () => {
  try {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (
      token &&
      token !== "undefined" &&
      userStr &&
      userStr !== "undefined"
    ) {
      return { user: JSON.parse(userStr), isAuthenticated: true };
    }

    // Clean up any corrupted values if present
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return { user: null, isAuthenticated: false };
  } catch (error) {
    console.error("Auth check failed:", error);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
  return { user: null, isAuthenticated: false };
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(getInitialAuth);
  const [loading, setLoading] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setAuth({ user: null, isAuthenticated: false });
    window.location.href = "/";
  };

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");

      if (token && userStr) {
        const userData = JSON.parse(userStr);
        setAuth({ user: userData, isAuthenticated: true });
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = (userData, token) => {
    if (!userData || !token) return;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    setAuth({ user: userData, isAuthenticated: true });
  };

  const updateUser = (updatedUserData) => {
    const newUserData = { ...auth.user, ...updatedUserData };
    localStorage.setItem("user", JSON.stringify(newUserData));
    setAuth((prev) => ({ ...prev, user: newUserData }));
  };

  const value = {
    user: auth.user,
    loading,
    isAuthenticated: auth.isAuthenticated,
    login,
    logout,
    updateUser,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};