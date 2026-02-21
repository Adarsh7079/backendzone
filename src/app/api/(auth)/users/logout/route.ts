import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Clear the token cookie
  const response = NextResponse.json({ message: "Logout successful", success: true });
  response.cookies.set("token", "", {
    httpOnly: true,
    expires: new Date(0), // Expire immediately
  });
  return response;
}
