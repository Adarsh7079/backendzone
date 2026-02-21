import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/models/userModel"; // Adjust based on your model path
import { connectDB } from "@/dbConfig/dbConfig";

// Ensure DB is connected
connectDB();

export async function GET(request: NextRequest) {
    try {
        // 1. Get the token
        const token = request.cookies.get("token")?.value || "";
        
        if (!token) {
            return NextResponse.json({ authenticated: false, data: null });
        }

        // 2. Verify Token
        const decoded: any = jwt.verify(token, process.env.TOKEN_SECRET!);

        // 3. Fetch LATEST data from MongoDB
        // We exclude the password for security
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return NextResponse.json({ authenticated: false, data: null });
        }

        // 4. Return the full user object (including projects, codingProfiles, etc.)
        return NextResponse.json({ 
            authenticated: true, 
            data: user 
        });

    } catch (error: any) {
        console.error("Auth Error:", error.message);
        return NextResponse.json({ 
            authenticated: false, 
            error: "Invalid or expired token" 
        }, { status: 401 });
    }
}