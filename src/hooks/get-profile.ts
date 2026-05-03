"use client"
import { useState, useEffect } from "react";

export function useUserProfile() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/users/me", {
        method: "GET",
        credentials: "include" // Ensure cookies are sent
      });
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const result = await response.json();
      console.log("API Response:", result);
      
      if (result.authenticated && result.data) {
        setData(result.data);
        setError(null);
      } else {
        setData(null);
        setError(result.error || "User not authenticated");
        console.warn("User not authenticated or no data:", result);
      }
    } catch (err: any) {
      console.error("Error fetching user:", err);
      setData(null);
      setError(err.message || "Failed to fetch user profile");
    } finally { 
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchUser();
  }, []);

  // Return loading state that prevents hydration mismatch
  return { data, loading: !mounted || loading, error, refetch: fetchUser };
}