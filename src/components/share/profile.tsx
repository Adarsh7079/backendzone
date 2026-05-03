"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Settings,
  Bug,
  History,
  HelpCircle,
  Bell,
  ChevronRight,
  Lock,
  LogOut,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import {
  ProfileMenu,
  ProfileMenuContent,
  ProfileMenuGroup,
  ProfileMenuHeader,
  ProfileMenuHeaderContent,
  ProfileMenuItem,
  ProfileMenuTrigger,
} from "@/components/anims/profile-menu";
import { AvatarProfile } from "./avatar-profile";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useUserProfile } from "@/hooks/get-profile";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/context/authContext";

export function Profile() {
  const [language, setLanguage] = useState<"EN" | "DE">("EN");
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { data: userData, loading, error } = useUserProfile();
  const router = useRouter();
  const { refetch } = useAuth();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/users/logout", { method: "POST" });
      
      if (response.ok) {
        toast.success("Logged out successfully");

        // Clear the global auth state by refetching
        await refetch(); 

        router.push("/login");
        router.refresh(); 
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  const userName = userData?.name || "User";
  const userEmail = userData?.email || "No email";
  return (
    <div className="relative z-[200]">
      <ProfileMenu>
        {/* Header */}
        <ProfileMenuHeader>
          {/* <ProfileMenuHeaderContent className="flex flex-col text-sm font-medium">
            Adarsh
          </ProfileMenuHeaderContent> */}

          <ProfileMenuTrigger className="">
            <div className="flex items-center justify-end">
              <AvatarProfile />
            </div>
          </ProfileMenuTrigger>
        </ProfileMenuHeader>

        {/* Dropdown */}
        <ProfileMenuContent>
          {/* Header Section */}
          <div className="flex items-center gap-3 px-4 py-4 border-b border-white/5">
            <AvatarProfile />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white leading-none">
                {loading ? "Loading..." : userName}
              </span>
              <span className="text-[11px] text-zinc-500 mt-1">
                {loading ? "..." : userEmail}
              </span>
            </div>
          </div>
         
          <ProfileMenuGroup className="py-2">
            <ProfileMenuItem>
            <Link href="/me" className="flex items-center gap-3 w-full">
              <User className="w-4 h-4 text-zinc-400" /> My Profile
            </Link>
            </ProfileMenuItem>
            <ProfileMenuItem>
              <Settings className="w-4 h-4 text-zinc-400" /> Account
            </ProfileMenuItem>

            <Separator className="my-1 bg-white/5" />

            <ProfileMenuItem>
              <HelpCircle className="w-4 h-4 text-zinc-400" /> Troubleshooting
            </ProfileMenuItem>
            <ProfileMenuItem
              onClick={toggleTheme}
              className="flex items-center justify-between w-full cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-4 h-4 flex items-center justify-center">
                  {/* Use resolvedTheme to ensure icons match the actual UI state */}
                  <Moon
                    className={`h-4 w-4 transition-all ${resolvedTheme === "dark" ? "scale-0 -rotate-90" : "scale-100 rotate-0"} text-zinc-400`}
                  />
                  <Sun
                    className={`absolute h-4 w-4 transition-all ${resolvedTheme === "dark" ? "scale-100 rotate-0" : "scale-0 rotate-90"} text-zinc-400`}
                  />
                </div>

                <span className="text-sm font-medium">
                  {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
                </span>
              </div>
            </ProfileMenuItem>
            <ProfileMenuItem>
              <Bell className="w-4 h-4 text-zinc-400" />
              <span className="flex-1">Notification</span>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
            </ProfileMenuItem>

            {/* Logout Section */}
            <div className="mt-2 border-t border-white/10 pt-1">
              <ProfileMenuItem 
                className="text-red-400 hover:bg-red-500/10 hover:text-red-400 cursor-pointer"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </ProfileMenuItem>
            </div>
          </ProfileMenuGroup>
        </ProfileMenuContent>
      </ProfileMenu>
    </div>
  );
}
