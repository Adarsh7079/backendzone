"use client"

import * as React from "react"
import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { ModeToggle } from "@/components/theme/toggle-theme"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { NAVIGATION_LINKS } from "@/constants/navigation"
import { NavProfile } from "@/components/share/nav-profile"
import { useAuth } from "@/context/authContext" // Import the custom hook

const Logo = () => (
  <img
    src="/Logo design for backendZone by Araag AI.png"
    alt="BackendZone Logo"
    className="h-[200px] w-[300px]  object-contain"
  />
)

const HamburgerIcon = ({ className, ...props }: React.SVGAttributes<SVGElement>) => (
  <svg
    aria-label="Menu"
    className={cn("pointer-events-none", className)}
    fill="none"
    height={16}
    role="img"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    width={16}
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]" d="M4 12L20 12" />
    <path className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45" d="M4 12H20" />
    <path className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]" d="M4 12H20" />
  </svg>
)

export const Navbar01 = React.forwardRef<HTMLElement, any>(
  ({ className, logo = <Logo />, signInText = "Sign In", signInHref = "/login", ctaText = "Get Started", ctaHref = "/register", onSignInClick, onCtaClick, ...props }, ref) => {
    const [isMobile, setIsMobile] = useState(false)
    const containerRef = useRef<HTMLElement>(null)
    const pathname = usePathname()
    const router = useRouter()

    // Get Auth state from Context instead of local state
    const { data: userData, loading } = useAuth()
    const isLoggedIn = !!userData && userData !== null

    // Handle Responsive view
    useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768)
      checkMobile()
      window.addEventListener("resize", checkMobile)
      return () => window.removeEventListener("resize", checkMobile)
    }, [])

    const combinedRef = React.useCallback((node: HTMLElement | null) => {
      containerRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) (ref as any).current = node
    }, [ref])

    return (
      <header className={cn("sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur px-2 md:px-6", className)} ref={combinedRef} {...props}>
        <div className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {isMobile && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button size="icon" variant="ghost" className="group h-9 w-9">
                    <HamburgerIcon />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-48 p-2">
                  <NavigationMenu className="max-w-none">
                    <NavigationMenuList className="flex-col items-start gap-1">
                      {NAVIGATION_LINKS.map((link, index) => (
                        <NavigationMenuItem className="w-full" key={index}>
                          <Link href={link.href} className={cn("flex w-full px-3 py-2 text-sm font-medium rounded-md", pathname === link.href ? "bg-accent" : "text-foreground/80")}>
                            {link.label}
                          </Link>
                        </NavigationMenuItem>
                      ))}
                    </NavigationMenuList>
                  </NavigationMenu>
                </PopoverContent>
              </Popover>
            )}
            <Link href="/" className="flex items-center text-primary">{logo}</Link>
            {!isMobile && (
              <NavigationMenu>
                <NavigationMenuList className="gap-1">
                  {NAVIGATION_LINKS.map((link, index) => (
                    <NavigationMenuItem key={index}>
                      <Link href={link.href} className={cn("group inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent", pathname === link.href ? "text-primary" : "text-foreground/80")}>
                        {link.label}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            )}
          </div>

          <div className="flex items-center gap-3">
            <ModeToggle />
            
            {/* Logic for Auth State */}
            {!loading && (
              <>
                {isLoggedIn ? (
                  <NavProfile /> 
                ) : (
                  <Button variant="ghost" size="sm" onClick={() => onSignInClick ? onSignInClick() : router.push(signInHref)}>
                    {signInText}
                  </Button>
                )}
              </>
            )}

            <Button size="sm" onClick={() => onCtaClick ? onCtaClick() : router.push(ctaHref)}>
              {ctaText}
            </Button>
          </div>
        </div>
      </header>
    )
  }
)

Navbar01.displayName = "Navbar01"