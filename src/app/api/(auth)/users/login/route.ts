import { connectDB } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Establish database connection
connectDB();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email, password } = reqBody;
        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
        }
        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        // console.log("match", isMatch)
        if (!isMatch) {
            return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
        }

        // Creating token data
        const tokenData={
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
        }
        // create token
        const token=await jwt.sign(tokenData, process.env.TOKEN_SECRET!,{expiresIn:"1d"});
        // Set in user cookie
        const response=NextResponse.json({
            message: "Login successful",
            success: true,
        })
        response.cookies.set("token",token,{
            httpOnly:true,
        })
        console.log("data from api", response)
        return response;

        // Optionally, generate a JWT or session here
        // return NextResponse.json({
        //     message: "Login successful",
        //     success: true,
        //     user: {
        //         _id: user._id,
        //         name: user.name, 
        //         email: user.email,
        //         phone: user.phone,
        //     },
        // });
    } catch (error: any) {
        console.error("Login error", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}