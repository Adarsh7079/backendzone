"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_LINKS } from "@/constants/navigation";
import { ModeToggle } from "../../theme/toggle-theme";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Profile } from "@/components/share/profile";

export function MobileSidebar() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed top-2 left-4 z-50">
      <Sheet>
        <SheetTrigger asChild>
          <button className="p-2 rounded-xl bg-card border shadow">
            <Menu className="w-5 h-5" />
          </button>
        </SheetTrigger>

        <SheetContent side="left" className="w-64 p-4">
          {/* Logo */}
          <div className="h-16 flex items-center font-bold text-lg">
            Adarsh
          </div>

          <nav className="flex flex-col gap-2 mt-4">
            {NAVIGATION_LINKS.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition
                    ${
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted"
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 flex items-center justify-between">
            <ModeToggle />
            {/* <button className="text-xl">⚙</button> */}
            <Profile/>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
