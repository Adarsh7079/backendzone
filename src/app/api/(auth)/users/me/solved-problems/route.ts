import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import mongoose from "mongoose";
import User from "@/models/userModel";
import { connectDB } from "@/dbConfig/dbConfig";

connectDB();

export async function PATCH(request: NextRequest) {
  try {
    const token = request.cookies.get("token")?.value || "";
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.TOKEN_SECRET!) as JwtPayload;
    const userId = decoded?.id as string | undefined;
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { problemId, solved } = await request.json();

    const normalizedProblemId = String(problemId || "").trim();

    if (!normalizedProblemId || typeof solved !== "boolean") {
      return NextResponse.json(
        { error: "problemId and solved(boolean) are required" },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(normalizedProblemId)) {
      return NextResponse.json({ error: "Invalid problemId" }, { status: 400 });
    }

    const updateQuery = solved
      ? { $addToSet: { solvedProblemIds: normalizedProblemId } }
      : { $pull: { solvedProblemIds: normalizedProblemId } };

    const updatedUser = await User.findByIdAndUpdate(userId, updateQuery, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Solved problems updated",
      solvedProblemIds: updatedUser.solvedProblemIds || [],
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update solved problems";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
