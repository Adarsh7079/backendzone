"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

export function useRoleRedirect() {
  const router = useRouter();

  const redirect = useCallback(() => {
    // 1. Get the token or user info from cookies/localStorage
    // Note: If your backend sets the cookie, it might take a millisecond to be available
    const cookieValue = document.cookie
      .split("; ")
      .find((row) => row.startsWith("userRole=")) // Or however you store the role
      ?.split("=")[1];

    // 2. Logic to determine destination
    if (cookieValue === "ADMIN") {
      router.push("/admin/dashboard");
    } else if (cookieValue === "USER") {
      router.push("/dashboard");
    } else {
      // Default fallback
      router.push("/");
    }

    // 3. Force a refresh to update the Navbar state
    router.refresh();
  }, [router]);

  return redirect;
}