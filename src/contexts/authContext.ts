import { createContext, useState } from "react";

interface UserType {
  name: string | null;
  email: string | null;
  avatar: string | null;
}

interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
  logout: () => void;
  user: UserType;
  setUser: (user: UserType) => void;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  logout: () => {},
  user: {
    name: null,
    email: null,
    avatar: null,
  },
  setUser: () => {},
});

// Check for saved user on mount
export const initializeAuth = () => {
  const savedUser = localStorage.getItem('user');
  if (savedUser) {
    try {
      const parsedUser = JSON.parse(savedUser);
      return {
        isAuthenticated: true,
        user: parsedUser
      };
    } catch (e) {
      console.error('Failed to parse saved user', e);
    }
  }
  return {
    isAuthenticated: false,
    user: {
      name: null,
      email: null,
      avatar: null,
    }
  };
};