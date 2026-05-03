"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_LINKS } from "@/constants/navigation";
import { ModeToggle } from "../../theme/toggle-theme";
import { MobileSidebar } from "./mobile-sidebar";
import { Profile } from "@/components/share/profile";
import { AvatarProfile } from "@/components/share/avatar-profile";
import { ProfileMenu } from "@/components/anims/profile-menu";
import { useAuth } from "@/context/authContext";
import { LogIn } from "lucide-react";

export default function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const { data: userData, loading } = useAuth();
  const isLoggedIn = !!userData && userData !== null;

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block fixed left-0 top-0 p-4 h-screen z-50">
        <aside
          className={`w-[76px] h-full rounded-2xl bg-card border border-border flex flex-col items-center shadow-md ${className}`}
        >
          {/* Logo */}
          <div className="h-16 flex items-center justify-center w-full">
            <Link href="/" className="text-lg font-bold">
              A
            </Link>
          </div>

          <div className="w-8 h-px bg-border my-2" />

          {/* Navigation */}
          <nav className="flex-1 flex flex-col items-center gap-3 py-4">
            {NAVIGATION_LINKS.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`w-11 h-11 flex items-center justify-center rounded-xl transition
                    ${isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                >
                  <Icon className="w-5 h-5" />
                </Link>
              );
            })}
          </nav>

          <div className=" flex flex-col gap-2 mb-2 items-center justify-center">
            {!loading && (
              <>
                {isLoggedIn ? (
                  <Profile />
                ) : (
                  <Link
                    href="/login"
                    className="w-11 h-11 flex items-center justify-center rounded-xl transition bg-muted text-foreground hover:bg-orange-500 hover:text-white"
                    title="Login"
                  >
                    <LogIn className="w-5 h-5" />
                  </Link>
                )}
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile Top Navigation */}
      <div className="md:hidden fixed top-0 left-0 w-screen  z-50">
        <nav className=" w-screen flex items-center justify-between px-4 h-14 bg-card border-b border-border">
          {/* Toggle Button */}
          <div>
            <MobileSidebar />
          </div>

          {/* Profile */}
          <AvatarProfile />
        </nav>
      </div>
    </>
  );
}
