"use client";
import React, { useState, useCallback } from "react";
import axios from "axios"; // ✅ Added Axios
import AdminProfile from "@/components/dashboard/admin/admin-profile";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const DYNAMIC_CATEGORIES = [
  { id: "dsa", name: "DSA" },
  { id: "system-design", name: "System Design" },
  { id: "oops", name: "OOPS" },
  { id: "sql", name: "SQL" },
  { id: "cn", name: "Computer Networks" },
  { id: "os", name: "Operating Systems" },
  { id: "dbms", name: "DBMS" },
  { id: "java", name: "Java Core" },
  { id: "javascript", name: "JavaScript" },
  { id: "python", name: "Python" },
];

const AdminDashboard = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhase, setUploadPhase] = useState<"idle" | "uploading" | "processing">("idle");
  const [totalRows, setTotalRows] = useState(0);
  const [uploadedRows, setUploadedRows] = useState(0);
  const [fileLoadProgress, setFileLoadProgress] = useState(0);
  const [fileLoadPhase, setFileLoadPhase] = useState<"idle" | "reading" | "parsing">("idle");
  const [fileLoading, setFileLoading] = useState(false);

  // ✅ Axios upload function (cleaner + better error handling)
  const handleUpload = useCallback(async () => {
    if (!selectedCategory || !file) {
      setMessage("Please select category and file");
      return;
    }

    setLoading(true);
    setMessage("");
    setUploadProgress(5);
    setUploadPhase("uploading");
    setUploadedRows(totalRows > 0 ? 1 : 0);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', selectedCategory);
    const uploadStartedAt = Date.now();

    try {
      // ✅ Axios with proper config for file uploads
      const response = await axios.post('/api/problems', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true, // ✅ Sends cookies (JWT token)
        onUploadProgress: (progressEvent) => {
          if (!progressEvent.total) {
            setUploadPhase("uploading");
            setUploadProgress((prev) => {
              const next = prev < 90 ? prev + 5 : prev;
              if (totalRows > 0) {
                const estimated = Math.max(
                  1,
                  Math.min(totalRows, Math.round((next * totalRows) / 100))
                );
                setUploadedRows(estimated);
              }
              return next;
            });
            return;
          }

          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          if (percent >= 100) {
            setUploadPhase("processing");
            setUploadProgress(100);
            if (totalRows > 0) setUploadedRows(totalRows);
            return;
          }

          setUploadPhase("uploading");
          const next = Math.max(percent, 5);
          setUploadProgress(next);
          if (totalRows > 0) {
            const estimated = Math.max(
              1,
              Math.min(totalRows, Math.round((next * totalRows) / 100))
            );
            setUploadedRows(estimated);
          }
        },
      });

      if (response.data.success) {
        setUploadPhase("processing");
        setUploadProgress(100);
        setUploadedRows(response.data.count ?? totalRows);
        setMessage(`✅ Success! ${response.data.count} problems uploaded to "${selectedCategory}"`);
        setFile(null);
        setSelectedCategory("");
        setTotalRows(0);
      }
    } catch (error: unknown) {
      // ✅ Better error handling with Axios
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || error.message || 'Upload failed';
        setMessage(`❌ Error: ${errorMessage}`);
      } else {
        setMessage("❌ Network error - please try again");
      }
    } finally {
      const elapsed = Date.now() - uploadStartedAt;
      if (elapsed < 800) {
        await new Promise((resolve) => setTimeout(resolve, 800 - elapsed));
      }
      setLoading(false);
      setUploadPhase("idle");
    }
  }, [selectedCategory, file, totalRows]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setMessage(""); 
      setUploadProgress(0);
      setUploadPhase("idle");
      setUploadedRows(0);
      setFileLoading(true);
      setFileLoadProgress(0);
      setFileLoadPhase("reading");

      try {
        const XLSX = await import("xlsx");
        const buffer = await new Promise<ArrayBuffer>((resolve, reject) => {
          const reader = new FileReader();

          reader.onprogress = (event) => {
            if (event.lengthComputable && event.total > 0) {
              const percent = Math.max(1, Math.round((event.loaded * 80) / event.total));
              setFileLoadProgress(percent);
            } else {
              setFileLoadProgress((prev) => (prev < 75 ? prev + 5 : prev));
            }
          };

          reader.onload = () => resolve(reader.result as ArrayBuffer);
          reader.onerror = () => reject(reader.error || new Error("Failed to read file"));
          reader.readAsArrayBuffer(selectedFile);
        });

        setFileLoadPhase("parsing");
        setFileLoadProgress((prev) => Math.max(prev, 85));
        const workbook = XLSX.read(buffer, { type: "array" });
        const firstSheetName = workbook.SheetNames[0];
        const firstSheet = workbook.Sheets[firstSheetName];
        const rows = XLSX.utils.sheet_to_json<unknown[]>(firstSheet, {
          header: 1,
          raw: false,
          defval: "",
          blankrows: false,
        });

        const validRows = rows
          .slice(1)
          .filter(
            (row) =>
              Array.isArray(row) &&
              row.some((cell) => String(cell ?? "").trim() !== "")
          ).length;
        setTotalRows(validRows);
        setFileLoadProgress(100);
      } catch {
        setTotalRows(0);
      } finally {
        setTimeout(() => {
          setFileLoading(false);
          setFileLoadPhase("idle");
          setFileLoadProgress(0);
        }, 350);
      }
    }
  };

  return (
    <Card className="mt-4 h-[calc(100vh-2rem)] overflow-hidden rounded-[32px] border-none shadow-none bg-transparent">
      <div className="grid grid-cols-4 h-full gap-6">
        {/* LEFT SECTION: Upload Form */}
        <div className="col-span-3 space-y-6">
          <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Content Management</CardTitle>
              <CardDescription>
                Select a track and upload Excel file to sync problems to database.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-8 pt-6">
              {/* Success/Error Message */}
              {message && (
                <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                  message.includes('✅') 
                    ? 'bg-green-50 border-green-200 text-green-800 dark:bg-green-500/10 dark:border-green-500/30' 
                    : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-500/10 dark:border-red-500/30'
                }`}>
                  {message.includes('✅') ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                  <span>{message}</span>
                </div>
              )}

              {/* Category Selection */}
              <div className="space-y-3">
                <Label className="text-sm font-bold uppercase tracking-widest text-zinc-500">
                  Select Category
                </Label>
                <Select onValueChange={setSelectedCategory} value={selectedCategory}>
                  <SelectTrigger className="w-full h-12 rounded-xl bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-white/10">
                    <SelectValue placeholder="Choose a track (DSA, System Design, etc.)" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {DYNAMIC_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id} className="rounded-lg">
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Excel Upload Zone */}
              <div className="space-y-3">
                <Label className="text-sm font-bold uppercase tracking-widest text-zinc-500">
                  Upload Excel File
                </Label>
                <label className={`
                  flex flex-col items-center justify-center w-full h-64 
                  border-2 border-dashed rounded-[32px] cursor-pointer
                  transition-all duration-200 p-6
                  ${file 
                    ? "border-emerald-500 bg-emerald-50/20 shadow-lg" 
                    : "border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:border-zinc-300"
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}
                `}>
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    {file ? (
                      <>
                        <FileSpreadsheet className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                        <p className="mb-2 text-lg font-bold text-emerald-700 dark:text-emerald-300 truncate max-w-full px-4">
                          {file.name}
                        </p>
                        <p className="text-xs text-emerald-600 uppercase tracking-wider font-semibold">
                          {file.size > 1024 * 1024 
                            ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
                            : `${Math.round(file.size / 1024)} KB`
                          }
                        </p>
                        <p className="text-xs text-zinc-500 uppercase tracking-tighter mt-1">Ready to sync</p>
                        {totalRows > 0 ? (
                          <p className="text-xs text-zinc-600 dark:text-zinc-300 uppercase tracking-wider mt-1">
                            {totalRows} rows detected
                          </p>
                        ) : null}
                        {loading ? (
                          <p className="text-xs text-blue-600 uppercase tracking-wider mt-1">
                            {uploadProgress}% uploaded
                          </p>
                        ) : null}
                        {fileLoading ? (
                          <p className="text-xs text-indigo-600 uppercase tracking-wider mt-1">
                            {fileLoadPhase === "parsing" ? "Parsing file..." : "Reading file..."} {fileLoadProgress}%
                          </p>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-16 h-16 text-zinc-400 mb-4" />
                        <p className="mb-2 text-sm text-zinc-500 dark:text-zinc-400 font-semibold">
                          <span className="font-bold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-zinc-400 uppercase tracking-tighter">
                          Excel files only (.xlsx, .xls) - Max 10MB
                        </p>
                        <p className="text-xs mt-2 text-zinc-500 bg-white/50 px-3 py-1 rounded-full">
                          problem | practice URL | difficulty | topic | category (optional)
                        </p>
                      </>
                    )}
                  </div>
                  <input 
                    type="file" 
                    className="hidden" 
                    accept=".xlsx,.xls"
                    onChange={handleFileChange}
                    disabled={loading}
                  />
                </label>
                {fileLoading ? (
                  <div className="space-y-2">
                    <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 transition-all duration-200"
                        style={{ width: `${fileLoadProgress}%` }}
                      />
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium text-right">
                      {fileLoadPhase === "parsing" ? "Parsing Excel data..." : "Loading file..."} {fileLoadProgress}%
                    </p>
                  </div>
                ) : null}
              </div>

              {/* Action Button */}
              <Button 
                onClick={handleUpload}
                disabled={!selectedCategory || !file || loading || fileLoading}
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-zinc-800 to-black text-white font-bold text-lg shadow-2xl hover:shadow-3xl hover:from-zinc-900 hover:to-zinc-900 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 group"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    {uploadPhase === "processing"
                      ? "Processing file..."
                      : `Syncing to Database... ${uploadProgress}%`}
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                    Sync Content to Database
                  </>
                )}
              </Button>
              {loading ? (
                <div className="space-y-2">
                  <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                  <div
                      className="h-full bg-emerald-500 transition-all duration-200"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium text-right">
                    {uploadPhase === "processing"
                      ? "Upload complete, saving to database..."
                      : totalRows > 0
                        ? `${uploadedRows}/${totalRows} rows uploaded (${uploadProgress}%)`
                        : `${uploadProgress}% uploaded`}
                  </p>
                </div>
              ) : null}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT SECTION: Profile */}
        <div className="col-span-1 h-full">
          <AdminProfile />
        </div>
      </div>
    </Card>
  );
};

export default AdminDashboard;
