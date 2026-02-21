"use client";
import { useState } from "react";
import { useAuth as useGlobalAuth } from "@/context/authContext"; // Import the Context
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRoleRedirect } from "@/hooks/useRoleRedirect";

export const useAuth = () => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, setIsPending] = useState(false);
  
  const { refetch } = useGlobalAuth(); // Get refetch from Context
  const router = useRouter();

  const login = async (values: any) => {
    setIsPending(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/users/login", {
        method: "POST",
        body: JSON.stringify(values),
        headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setSuccess("Login successful!");

      // 1. CRITICAL: Trigger the context to re-fetch user data
      // This tells the Navbar to switch from "Sign In" to "Profile"
      await refetch();

      // 2. Refresh the server state
      router.refresh();

      // 3. Optional: Redirect here or let the component handle it
      router.push("/me");

    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsPending(false);
    }
  };
  const roleRedirect = useRoleRedirect();
  const register = async (values: any) => {
    setError("");
    setSuccess("");
    setIsPending(true);

    try {
      const response = await axios.post("/api/users/signup", values);
      const message = response.data.message || "Registration successful";

      setSuccess(message);
      toast.success(message);

      setTimeout(() => {
        roleRedirect();
      }, 800);

    } catch (err: any) {
      const msg = err?.response?.data?.error || "Registration failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsPending(false);
    }
  };

  return { login, error, success, isPending, register};
};