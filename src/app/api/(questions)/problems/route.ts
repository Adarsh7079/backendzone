import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Problem from "@/models/questionModel";
import { connectDB } from "@/dbConfig/dbConfig";

// ✅ FIXED: Dynamic import for XLSX
connectDB();

type JwtPayload = { id?: string };

const normalizeHeader = (value: unknown) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const findColumnIndex = (headers: unknown[], aliases: string[]) => {
  const normalizedAliases = new Set(aliases.map((alias) => normalizeHeader(alias)));
  for (let i = 0; i < headers.length; i += 1) {
    if (normalizedAliases.has(normalizeHeader(headers[i]))) {
      return i;
    }
  }
  return -1;
};

const normalizeDifficulty = (value: string) => {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return "";

  if (["1", "easy", "e"].includes(normalized) || normalized.includes("easy")) return "Easy";
  if (["2", "medium", "med", "m"].includes(normalized) || normalized.includes("medium")) return "Medium";
  if (["3", "hard", "h"].includes(normalized) || normalized.includes("hard")) return "Hard";

  return "";
};

const normalizeCategory = (value: string) => {
  const normalized = value.trim();
  if (!normalized) return "";

  const lowered = normalized.toLowerCase();
  if (["true", "false", "1", "0", "yes", "no", "null", "undefined"].includes(lowered)) {
    return "";
  }

  return normalized;
};

const normalizeTopic = (value: string) => {
  const raw = value.trim();
  if (!raw) return "";

  if (raw.startsWith("[") && raw.endsWith("]")) {
    const normalizedJson = raw.replace(/'/g, "\"");
    try {
      const parsed = JSON.parse(normalizedJson);
      if (Array.isArray(parsed)) {
        const first = parsed
          .map((item) => String(item ?? "").trim())
          .find((item) => item.length > 0);
        return first || "";
      }
    } catch {
      // fallback parsing below
    }

    const cleaned = raw
      .replace(/^\[/, "")
      .replace(/\]$/, "")
      .split(",")
      .map((part) => part.replace(/['"]/g, "").trim())
      .filter(Boolean);

    return cleaned[0] || "";
  }

  return raw;
};

const normalizePaidOnly = (value: string) => {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return false;
  return ["true", "1", "yes", "y", "paid", "premium"].includes(normalized);
};

const getCellValue = (row: unknown[], primaryIndex: number, fallbackIndex: number) => {
  const raw =
    primaryIndex >= 0
      ? row[primaryIndex]
      : fallbackIndex >= 0
        ? row[fallbackIndex]
        : "";

  return String(raw ?? "").trim();
};


export async function POST(request: NextRequest) {
    try {
        const XLSX = await import('xlsx');
        
        // ✅ AUTH - FIXED scope
        const token = request.cookies.get("token")?.value || "";
        if (!token) {
            return NextResponse.json({ success: false, error: "Authentication required" }, { status: 401 });
        }
        const decoded = jwt.verify(token, process.env.TOKEN_SECRET!) as JwtPayload;
        const userId = decoded.id; // ✅ Now in scope!
        if (!userId) {
            return NextResponse.json({ success: false, error: "Invalid auth token" }, { status: 401 });
        }

        const data = await request.formData();
        const file = data.get('file') as File;
        const category = (data.get('category') as string)?.trim();

        console.log("📁 File:", file?.name);
        console.log("🏷️ Category:", category);
        console.log("👤 UserID:", userId);

        if (!file) {
            return NextResponse.json({ success: false, error: 'Missing file' }, { status: 400 });
        }

        // ✅ EXCEL PARSING - WORKS!
        const buffer = Buffer.from(await file.arrayBuffer());
        const workbook = XLSX.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        
        const jsonData = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
            header: 1,
            raw: false,
            defval: "",
            blankrows: true
        });

        console.log("📊 Total rows:", jsonData.length);
        console.log("🔍 Sample row:", jsonData[1]);

        if (jsonData.length <= 1) {
            return NextResponse.json({ success: false, error: 'Excel file is empty' }, { status: 400 });
        }

        const headers = Array.isArray(jsonData[0]) ? jsonData[0] : [];
        const titleIdx = findColumnIndex(headers, ["problem", "title", "question", "question title", "name"]);
        const practiceIdx = findColumnIndex(headers, ["practiceUrl", "practice link", "practice", "problemLink", "url", "leetcode url", "link", "articleUrl", "videoUrl"]);
        const difficultyIdx = findColumnIndex(headers, ["difficulty", "level"]);
        const topicIdx = findColumnIndex(headers, ["topic", "topics", "topicTag", "topicTags", "tags", "tag"]);
        const categoryIdx = findColumnIndex(headers, ["category", "module", "track"]);
        const paidIdx = findColumnIndex(headers, ["paidOnly", "isPaid", "paid", "premium", "isPremium", "locked"]);
        const hasRecognizedHeaders = [titleIdx, practiceIdx, difficultyIdx, topicIdx, categoryIdx, paidIdx].some((idx) => idx >= 0);

        // ✅ PROCESS ROWS - supports header-based mapping + legacy positional mapping
        const problems = jsonData.slice(1).map((row: unknown[], index: number) => {
            if (!Array.isArray(row) || row.length === 0) return null;

            const problem = getCellValue(row, titleIdx, hasRecognizedHeaders ? -1 : 0);
            const practiceUrl = getCellValue(row, practiceIdx, hasRecognizedHeaders ? -1 : 1);
            const difficulty = normalizeDifficulty(getCellValue(row, difficultyIdx, hasRecognizedHeaders ? -1 : 2));
            const topic = normalizeTopic(getCellValue(row, topicIdx, hasRecognizedHeaders ? -1 : 3));
            const rowCategory = normalizeCategory(getCellValue(row, categoryIdx, hasRecognizedHeaders ? -1 : 4));
            const isPaid = normalizePaidOnly(getCellValue(row, paidIdx, hasRecognizedHeaders ? -1 : -1));
            // If admin selected a category in UI, enforce it for segregation.
            const finalCategory = category || rowCategory || "uncategorized";

            console.log(`Row ${index + 2}: [${problem}, ${practiceUrl}, ${difficulty}, ${topic}, ${finalCategory}, paid=${isPaid}]`);

            return {
                problem,
                practiceUrl,
                difficulty,
                topic,
                category: finalCategory,
                isPaid,
                uploadedBy: userId  // ✅ FIXED - now defined!
            };
        }).filter((p): p is NonNullable<typeof p> => {
            const isValid = Boolean(p && p.problem && p.practiceUrl && p.difficulty && p.topic && !p.isPaid);
            return isValid;
        });

        console.log("🎯 Final valid problems:", problems.length);

        if (problems.length === 0) {
            return NextResponse.json({ 
                success: false, 
                error: 'No valid problems found - check Excel format',
                debug: { sampleRow: jsonData[1] }
            }, { status: 400 });
        }

        await Problem.insertMany(problems);
        return NextResponse.json({ success: true, count: problems.length, category: category || "mixed categories" });

    } catch (error: unknown) {
        console.error("💥 Upload Error:", error);
        const message = error instanceof Error ? error.message : "Upload failed";
        return NextResponse.json({ success: false, error: message }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category')?.trim() || "";
        const topic = searchParams.get('topic');

        const query: Record<string, unknown> = {};
        if (category) {
          const escaped = category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          query.category = new RegExp(`^${escaped}$`, "i");
        }
        if (topic) query.topic = topic;
        query.isPaid = { $ne: true };

        const problems = await Problem.find(query)
            .select("_id problem practiceUrl difficulty category topic")
            .sort({ difficulty: 1, problem: 1 })
            .lean();

        return NextResponse.json({
            success: true,
            problems,
            filters: { category, topic }
        });
    } catch {
        return NextResponse.json({ success: false, error: "Failed to fetch problems" }, { status: 500 });
    }
}
