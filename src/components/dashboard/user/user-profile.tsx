"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import {
  Maximize2,
  GraduationCap,
  BriefcaseBusiness,
  Edit3,
  UserCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useUserProfile } from "@/hooks/get-profile";
import { Suspense } from "react";

const UserProfile = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { data, loading, error } = useUserProfile();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2">Loading Profile...</span>
      </div>
    );
  }
  
  if (error || !data) {
    return (
      <div className="p-10 text-center">
        <p className="text-red-500">Error loading profile</p>
        <p className="text-gray-600 text-sm mt-2">{error || "No user data found"}</p>
      </div>
    );
  }
  
  const userData = data;
  const USER_DATA = {
    name: userData.name || "User",
    username: userData.email || "No email",
    role: userData.role || "user",
    education: "Punjab Technical University",
    about:
      "Passionate Fullstack Engineer with a focus on building high-performance web applications. I love turning complex problems into simple, beautiful, and intuitive designs. Currently specializing in the MERN stack and Next.js, I strive to create seamless user experiences that bridge the gap between functionality and aesthetics. Beyond coding, I enjoy exploring system architecture and contributing to open-source projects.",
    work: [
      {
        company: "Hashedin by Deloitte",
        role: "Frontend Developer",
        period: "2025 - Present",
        isCurrent: true,
      },
      {
        company: "Contract Software Developer",
        role: "Fullstack Engineer",
        period: "2023 - 2024",
        isCurrent: false,
      },
      {
        company: "Property Station",
        role: "MERN Stack Developer",
        period: "2022 - 2023",
        isCurrent: false,
      },
    ],
  };
  const truncatedText = USER_DATA.about.slice(0, 115) + "...";

  return (
    <div className="flex items-center justify-center bg-zinc-50 dark:bg-zinc-950/50">
      <div className="w-full max-w-md h-full max-h-[95vh] flex flex-col overflow-hidden pb-2 relative bg-white dark:bg-zinc-950 rounded-[40px] shadow-2xl border border-zinc-200 dark:border-white/10">
        {/* Edit Button */}
        <Link
          href="/edituser"
          className="absolute top-6 right-6 z-50 p-3 bg-white dark:bg-zinc-900 rounded-full shadow-lg border border-zinc-200 dark:border-zinc-800 hover:scale-110 active:scale-95 transition-all text-zinc-600 dark:text-zinc-300"
        >
          <Edit3 size={18} />
        </Link>

        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 space-y-6 scrollbar-hide">
          <style
            dangerouslySetInnerHTML={{
              __html: `.scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }`,
            }}
          />

          {/* Profile Header */}
          <div className="flex flex-col items-center pt-4">
            <div className="w-28 h-28 rounded-full bg-blue-100 dark:bg-blue-900/30 overflow-hidden mb-4 border-4 border-white dark:border-zinc-900 shadow-sm">
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Adarsh"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white leading-tight">
              {USER_DATA.name}
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium tracking-tight">
              {USER_DATA.username}
            </p>
          </div>

          {/* ABOUT ME with Show More/Less */}
          <div className="bg-zinc-50 dark:bg-zinc-900/40 p-4 rounded-[24px] border border-zinc-100 dark:border-white/5 transition-all duration-300">
            <h3 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-2">
              <UserCircle size={14} /> About Me
            </h3>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isExpanded ? USER_DATA.about : truncatedText}
            </p>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-2 text-[10px] font-bold text-blue-500 hover:text-blue-600 flex items-center gap-1 transition-colors"
            >
              {isExpanded ? (
                <>
                  SHOW LESS <ChevronUp size={12} />
                </>
              ) : (
                <>
                  SHOW MORE <ChevronDown size={12} />
                </>
              )}
            </button>
          </div>

          <Separator className="bg-zinc-100 dark:bg-white/5" />

          {/* Education */}
          <div>
            <h3 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-3">
              Education
            </h3>
            <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-900/50 p-3 rounded-2xl border border-zinc-100 dark:border-white/5">
              <div className="p-2 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
                <GraduationCap size={20} className="text-blue-500" />
              </div>
              <div className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {USER_DATA.education}
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h3 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-4">
              Work Experience
            </h3>
            <div className="relative space-y-6 pl-2">
              <div className="absolute left-[13px] top-2 bottom-2 w-[1.5px] bg-zinc-100 dark:border-white/5" />
              {USER_DATA.work.map((job, index) => (
                <div key={index} className="relative flex gap-4 items-start">
                  <div
                    className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full shrink-0 shadow-sm
                    ${job.isCurrent ? "bg-blue-500 text-white ring-4 ring-blue-500/10" : "bg-white dark:bg-zinc-800 text-zinc-400 border dark:border-zinc-700"}`}
                  >
                    <BriefcaseBusiness size={12} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                      {job.company}
                    </p>
                    <p className="text-xs text-zinc-500 italic mt-0.5">
                      {job.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Identity Card */}
          <div className="bg-zinc-900 dark:bg-zinc-900 rounded-[32px] p-5 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-blue-500/20 transition-all duration-500" />
            <div className="flex justify-between items-center mb-4 relative z-10">
              <span className="font-bold text-base tracking-tight italic opacity-80">
                Member ID
              </span>
              <Maximize2 size={16} className="opacity-50" />
            </div>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-14 h-14 rounded-full bg-emerald-400/20 overflow-hidden border-2 border-emerald-400/50">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Family"
                  alt="Guardian"
                />
              </div>
              <div>
                <p className="font-bold text-sm tracking-wide">
                  {USER_DATA.name.toUpperCase()}
                </p>
                <p className="text-[10px] text-white/50 font-semibold tracking-wider uppercase">
                  {USER_DATA.role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
