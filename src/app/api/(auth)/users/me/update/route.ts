import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import User from "@/models/userModel";
import { connectDB } from "@/dbConfig/dbConfig";

connectDB();

export async function PUT(request: NextRequest) {
    try {
        const token = request.cookies.get("token")?.value || "";
        if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const decoded = jwt.verify(token, process.env.TOKEN_SECRET!) as JwtPayload;
        const userId = decoded?.id as string | undefined;
        if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        
        const { work, codingProfiles, projects, skills, name, phone, solvedProblemIds } = await request.json();

        const $set: Record<string, unknown> = {};
        if (typeof name !== "undefined") $set.name = name;
        if (typeof phone !== "undefined") $set.phone = phone;
        if (typeof work !== "undefined") $set.work = work;
        if (typeof codingProfiles !== "undefined") $set.codingProfiles = codingProfiles;
        if (typeof projects !== "undefined") $set.projects = projects;
        if (typeof skills !== "undefined") $set.skills = skills;
        if (typeof solvedProblemIds !== "undefined") $set.solvedProblemIds = solvedProblemIds;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                $set
            },
            { new: true, runValidators: true }
        ).select("-password");

        if (!updatedUser) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        return NextResponse.json({
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed to update profile";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
