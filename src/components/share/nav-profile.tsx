"use client";

import {
  LogOut,
  Settings,
  User,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast"; // Import React Hot Toast

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AvatarProfile } from "./avatar-profile";
import { useAuth } from "@/context/authContext";

export function NavProfile() {
  const router = useRouter();
  const { data: userData, refetch } = useAuth();

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/users/logout", { method: "POST" });
      
      if (response.ok) {
        toast.success("Logged out successfully");

        // Clear the global auth state by refetching (it will return null/false now)
        await refetch(); 

        router.push("/login");
        router.refresh(); 
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

 

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="cursor-pointer outline-none">
        <div>
          <AvatarProfile />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-64 mt-2" align="end">
        {/* Profile Header (Matches your reference) */}
        <div className="flex items-center gap-3 px-3 py-3">
          <AvatarProfile />
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">
              {userData?.name || "User"}
            </span>
            <span className="text-[11px] text-muted-foreground mt-1">
              {userData?.email || "No email"}
            </span>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <Link href="/me">
            <DropdownMenuItem className="cursor-pointer">
              <User className="mr-2 h-4 w-4 text-zinc-500" />
              <span>My Profile</span>
            </DropdownMenuItem>
          </Link>
          <DropdownMenuItem className="cursor-pointer">
            <Settings className="mr-2 h-4 w-4 text-zinc-500" />
            <span>Account</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer">
            <div className="flex items-center w-full justify-between">
              <div className="flex items-center">
                <Settings className="mr-2 h-4 w-4 text-zinc-500" />
                <span>Notifications</span>
              </div>
              <ChevronRight className="h-3 w-3 text-zinc-400" />
            </div>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Logout Section */}
        <DropdownMenuItem
          onClick={handleLogout}
          className="text-red-500 focus:text-red-500 focus:bg-red-500/10 cursor-pointer"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}