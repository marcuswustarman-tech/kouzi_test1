import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import { useState } from "react";
import { AuthContext, initializeAuth } from '@/contexts/authContext';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeContext } from "@/contexts/themeContext";
import { useTheme } from "@/hooks/useTheme";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({
    name: null,
    email: null,
    avatar: null,
  });
  const themeState = useTheme();

  const logout = () => {
    setIsAuthenticated(false);
    setUser({
      name: null,
      email: null,
      avatar: null,
    });
    localStorage.removeItem('user');
  };

  // Initialize auth state on component mount
  useState(() => {
    const { isAuthenticated: initialAuth, user: initialUser } = initializeAuth();
    setIsAuthenticated(initialAuth);
    setUser(initialUser);
  });

  return (
    <ThemeContext.Provider value={themeState}>
      <AuthContext.Provider
        value={{ isAuthenticated, setIsAuthenticated, logout, user, setUser }}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/other" element={<div className="text-center text-xl py-10">Other Page - Coming Soon</div>} />
        </Routes>
        <Footer />
      </AuthContext.Provider>
    </ThemeContext.Provider>
  );
}
