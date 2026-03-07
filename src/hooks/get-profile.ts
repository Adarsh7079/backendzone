"use client"
import { useState, useEffect } from "react";

export function useUserProfile() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const response = await fetch("/api/users/me");
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching user:", error);
      setData({ authenticated: false, error: "Network error" });
    } finally { 
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return { data, loading, refetch: fetchUser };
}