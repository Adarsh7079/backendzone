import { connectDB } from "@/dbConfig/dbConfig"
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";


// Statblish database connection
connectDB();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { name, email, phone, password } = reqBody;
        console.log(reqBody);

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        // Create new user (let pre-save hook hash password)
        const newUser = new User({
            name,
            email,
            phone,
            password
        });

        try {
            const savedUser = await newUser.save();
            // console.log(savedUser);

            // send verification email

            await sendEmail(
                {
                    email,
                    emailType:"VERIFY",
                    userId:savedUser._id
                });

            
            return NextResponse.json({
                message: "User created successfully",
                success: true,
                savedUser
            });
        } catch (err: any) {
            // Handle duplicate key error (MongoDB error code 11000)
            if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
                return NextResponse.json({ error: "Email already exists" }, { status: 400 });
            }
            throw err;
        }
    } catch (error: any) {
        console.error("Signup error", error)
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}