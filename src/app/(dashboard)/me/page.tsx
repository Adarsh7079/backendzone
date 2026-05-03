"use client";
import RollingText from "@/components/anims/rolling-text";
import DynamicDSACard from "@/components/dashboard/user/dynamic-progress-card";
import EnrollmentCarousel from "@/components/dashboard/user/enroll-course";
import UserProfile from "@/components/dashboard/user/user-profile";
import { AnalyticsCircle } from "@/components/share/progress-ring";
import { Card, CardContent } from "@/components/ui/card";
import {
  Code2,
  Globe,
  Cpu,
  Palette,
  Database,
  Layout,
  Terminal,
  ExternalLink,
  FolderCode,
  CircleDot,
  Github,
} from "lucide-react";
import MonthlyStack from "@/components/dashboard/user/monthly-stack";
import {useUserProfile} from "@/hooks/get-profile";
import { Suspense } from "react";





const easy = 50;
const easyTotal = 100;
const medium = 20;
const mediumTotal = 100;
const hard = 10;
const hardTotal = 100;
// const SKILLS = [
//   {
//     name: "React / Next.js",
//     icon: <Layout size={14} />,
//     color: "text-blue-500",
//   },
//   { name: "TypeScript", icon: <Code2 size={14} />, color: "text-blue-600" },
//   { name: "Tailwind CSS", icon: <Palette size={14} />, color: "text-cyan-500" },
//   { name: "Node.js", icon: <Globe size={14} />, color: "text-green-600" },
//   {
//     name: "PostgreSQL",
//     icon: <Database size={14} />,
//     color: "text-indigo-500",
//   },
//   { name: "System Design", icon: <Cpu size={14} />, color: "text-orange-500" },
//   { name: "Docker", icon: <Terminal size={14} />, color: "text-sky-600" },
//   { name: "Redux", icon: <Layout size={14} />, color: "text-purple-500" },
//   { name: "GraphQL", icon: <Globe size={14} />, color: "text-pink-500" },
// ];

// const PROJECTS = [
//   {
//     title: "Portfolio Dashboard",
//     url: "https://github.com/adarsh/portfolio",
//     description: [
//       "Built with Next.js 14 and Tailwind CSS for high performance.",
//       "Integrated Zod for robust client-side form validation.",
//       "Features a custom Bento Grid UI with dark mode support.",
//     ],
//   },
//   {
//     title: "E-Commerce Engine",
//     url: "https://shop-dev.com",
//     description: [
//       "Implemented Stripe API for secure payment processing.",
//       "Optimized images using Next/Image for 40% faster loads.",
//       "Redux Toolkit for global state management.",
//     ],
//   },
// ];
const MONTHLY_STATS = [
  { month: "Aug", score: 45, level: "bg-emerald-500/20" },
  { month: "Sep", score: 60, level: "bg-emerald-500/40" },
  { month: "Oct", score: 30, level: "bg-emerald-500/10" },
  { month: "Nov", score: 85, level: "bg-emerald-500/70" },
  { month: "Dec", score: 95, level: "bg-emerald-500" },
  { month: "Jan", score: 70, level: "bg-emerald-500/50" },
];

// const CODING_PROFILES = [
//   {
//     name: "LeetCode",
//     username: "adarsh_8271",
//     url: "https://leetcode.com/u/adarsh_8271/",
//     icon: <Code2 className="text-orange-500" size={18} />,
//     color: "hover:bg-orange-50 dark:hover:bg-orange-500/10",
//   },
//   {
//     name: "Codeforces",
//     username: "adarsh_kumar",
//     url: "https://codeforces.com/profile/adarsh_kumar",
//     icon: <Terminal className="text-blue-500" size={18} />,
//     color: "hover:bg-blue-50 dark:hover:bg-blue-500/10",
//   },
//   {
//     name: "GitHub",
//     username: "adarshk8271",
//     url: "https://github.com/adarshk8271",
//     icon: <Github className="text-zinc-800 dark:text-zinc-200" size={18} />,
//     color: "hover:bg-zinc-100 dark:hover:bg-white/5",
//   },
//   {
//     name: "Codeforces",
//     username: "adarsh_kumar",
//     url: "https://codeforces.com/profile/adarsh_kumar",
//     icon: <Terminal className="text-blue-500" size={18} />,
//     color: "hover:bg-blue-50 dark:hover:bg-blue-500/10",
//   },
//   {
//     name: "GitHub",
//     username: "adarshk8271",
//     url: "https://github.com/adarshk8271",
//     icon: <Github className="text-zinc-800 dark:text-zinc-200" size={18} />,
//     color: "hover:bg-zinc-100 dark:hover:bg-white/5",
//   },
// ];

const User = () => {
  const { data, loading, error } = useUserProfile();    
  console.log({"User Profile Data": data, loading, error});     
  
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-orange-500"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-10 text-center">
        <p className="text-red-500 mb-2">Error loading profile</p>
        <p className="text-gray-600">{error || "No profile data found"}</p>
        <p className="text-sm text-gray-500 mt-4">Please try refreshing the page or logging in again.</p>
      </div>
    );
  }

  // This is the real user object from MongoDB
  const userData = data;
  const PROJECTS = userData.projects || [];
  const CODING_PROFILES = userData.codingProfiles || [];
  const SKILLS = userData.skills || [];
  return (
    /* Allow scrolling to see all content */
    <div className="mt-4 min-h-screen overflow-y-auto p-2">
      <div className="grid grid-cols-4 gap-8">
        <div className="col-span-3  ml-2">
          {/* Heading */}
          <Card className=" col-span-3  px-5 rounded-[32px]  ">
            <RollingText
              text="Remind yourself why you started this journey in the first place"
              className="text-orange-600 font-bold text-2xl mb-2"
              transition={{ duration: 0.8, ease: "circOut" }}
            />
          </Card>

          {/* Progres */}
          <div className=" grid  grid-cols-3  mt-2 gap-1">
            <Card className="px-4 grid grid-cols-4 gap-0 rounded-[32px]  bg-zinc-50 dark:bg-zinc-950/50 ">
              <DynamicDSACard />
            </Card>
            <Card className="p-5 rounded-[32px] bg-white dark:bg-zinc-950 border-zinc-200 dark:border-white/10 shadow-sm flex flex-col">
              <style
                dangerouslySetInnerHTML={{
                  __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `,
                }}
              />

              {/* Static Header */}
              <div className="flex items-center justify-between mb-4 shrink-0">
                <p className="text-sm font-semibold  uppercase tracking-widest text-zinc-500 dark:text-zinc-500">
                  Technical Skills
                </p>
                <span className="text-[9px] font-bold bg-zinc-100 dark:bg-zinc-900 px-2 py-0.5 rounded-full text-zinc-500 border border-zinc-200/50 dark:border-white/5">
                  {SKILLS.length}
                </span>
              </div>

              {/* Scrollable Skills Area */}
              <div className="flex flex-wrap gap-2 overflow-y-auto max-h-[140px] hide-scrollbar py-1">
                {SKILLS.map((skill: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl 
                       bg-zinc-50 dark:bg-zinc-900/50 
                       border border-zinc-100 dark:border-white/5
                       transition-all active:scale-95"
                  >
                    <span className={`${skill.color} shrink-0`}>
                      {skill.icon}
                    </span>
                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Suble gradient to indicate more content exists below */}
              <div className="h-2 w-full bg-gradient-to-t  bg-zinc-50 dark:bg-zinc-950/50 to-transparent mt-[-8px] pointer-events-none rounded-b-[32px]" />
            </Card>
            <div className="  max-h-[300px]">
              <MonthlyStack/>
            </div>
          </div>

          <div className="grid  grid-cols-3  mt-2 gap-1">
          <div className=" p-5 g-zinc-50 dark:bg-zinc-900/50  rounded-[32px]  col-span-2">
             asdsad
            </div>
           

            <Card className="rounded-[32px] border-zinc-200 dark:border-white/10 shadow-sm  overflow-y-auto max-h-[300px] hide-scrollbar bg-white dark:bg-zinc-950">
              <CardContent className=" ">
                {/* Header */}
                <div className="flex items-center justify-between mb-2 px-1">
                  <p className="text-sm font-semibold  text-zinc-500  uppercase tracking-widest">
                    Coding Profiles
                  </p>
                  {/* <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-bold text-zinc-400">
                      SYNCED
                    </span>
                  </div> */}
                </div>
                {/* Profile Links */}
                <div className="space-y-1">
                  {CODING_PROFILES.map((profile: any, index: number) => (
                    <a
                      key={index}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-between p-3 rounded-2xl transition-all duration-200 group ${profile.color}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-zinc-50 dark:bg-zinc-900 rounded-xl group-hover:scale-110 transition-transform">
                          {profile.icon}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-zinc-800 dark:text-zinc-100 leading-none">
                            {profile.name}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-1 font-medium italic">
                            {profile.username}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <ExternalLink
                          size={14}
                          className="text-zinc-300 group-hover:text-zinc-600 dark:group-hover:text-zinc-100 transition-colors"
                        />
                      </div>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          {/* Project */}
          <Card className="mt-2 p-5 rounded-[32px] h-[200px] bg-white dark:bg-zinc-950 border-zinc-200 dark:border-white/10 shadow-sm flex flex-col overflow-hidden">
            <style
              dangerouslySetInnerHTML={{
                __html: `
              .hide-scrollbar::-webkit-scrollbar { display: none; }
              .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `,
              }}
            />

            {/* Internal Scrollable Area */}
            <div className="flex-1 overflow-y-auto hide-scrollbar space-y-2">
              {PROJECTS.map((project: any, index: number) => (
                <div key={index} className="space-y-3">
                  {/* Project Header */}
                  <div className="flex items-center justify-between sticky top-0 bg-white dark:bg-zinc-950 pb-1 z-10">
                    <div className="flex items-center gap-2">
                      <FolderCode size={18} className="text-blue-500" />
                      <h3 className="font-bold text-zinc-900 dark:text-zinc-100 truncate max-w-[180px]">
                        {project.title}
                      </h3>
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      className="p-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-blue-500 transition-colors"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  {/* Bullet List Description */}
                  <ul className="space-y-2 pb-4">
                    {project.description.map((bullet: any, idx: number) => (
                      <li
                        key={idx}
                        className="flex gap-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed"
                      >
                        <CircleDot
                          size={8}
                          className="mt-1 shrink-0 text-orange-500"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-span-1">
          {/* Sidebar Area */}
          <UserProfile />
        </div>
        
      </div>
    </div>
  );
};

export default User;
