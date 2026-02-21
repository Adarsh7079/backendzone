"use client";
import React, { createContext, useContext } from "react";
import { useUserProfile } from "@/hooks/get-profile";

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // Your hook already returns { data, loading, refetch }
  const auth = useUserProfile(); 
  
  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);