import React, { useEffect, useState } from "react";
import Link from "next/link";

export function AuthNavLinks() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check for token cookie
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("token="))
      ?.split("=")[1];
    setIsLoggedIn(!!token);
  }, []);

  return (
    <>
      {isLoggedIn ? (
        <Link href="/api/(auth)/users/logout">
          Logout
        </Link>
      ) : (
        <Link href="/login">
          Login
        </Link>
      )}
    </>
  );
}
