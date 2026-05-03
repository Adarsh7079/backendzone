"use client"

import React from "react"
import { AnimatePresence, motion } from "motion/react"
import { cn } from "@/lib/utils"

/* ───────────────── variants ───────────────── */

const menuVariants = {
  open: { opacity: 1, scale: 1 },
  closed: { opacity: 0, scale: 0.95 },
}

const nameVariants = {
  open: { width: "auto", opacity: 1 },
  closed: { width: 0, opacity: 0 },
}

/* ───────────────── context ───────────────── */

type ProfileMenuContextType = {
  open: boolean
  toggle: () => void
}

const ProfileMenuContext = React.createContext<ProfileMenuContextType | null>(
  null
)

function useProfileMenu() {
  const ctx = React.useContext(ProfileMenuContext)
  if (!ctx) return { open: false, toggle: () => {} }
  return ctx
}

/* ───────────────── root ───────────────── */

export function ProfileMenu({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  const [open, setOpen] = React.useState(false)

  return (
    <ProfileMenuContext.Provider value={{ open, toggle: () => setOpen((p) => !p) }}>
      <div className={cn("relative w-fit h-fit", className)}>
        {children}
      </div>
    </ProfileMenuContext.Provider>
  )
}

/* ───────────────── header ───────────────── */

export function ProfileMenuHeader({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  const { open } = useProfileMenu()

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 transition-all",
        open ? "p-2" : "p-0",
        className
      )}
    >
      {children}
    </div>
  )
}

/* ───────────────── trigger ───────────────── */

export function ProfileMenuTrigger({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  const { toggle } = useProfileMenu()

  return (
    <div
      onClick={toggle}
      className={cn("ml-auto cursor-pointer", className)}
    >
      {children}
    </div>
  )
}

/* ───────────────── header content ───────────────── */

export function ProfileMenuHeaderContent({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  const { open } = useProfileMenu()

  return (
    <motion.div
      variants={nameVariants}
      animate={open ? "open" : "closed"}
      initial="closed"
      transition={{ duration: 0.15 }}
      className={cn("overflow-hidden whitespace-nowrap", className)}
    >
      {children}
    </motion.div>
  )
}

/* ───────────────── profile-menu.tsx ───────────────── */

/* ───────────────── profile-menu.tsx ───────────────── */

export function ProfileMenuContent({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  const { open, toggle } = useProfileMenu();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay to close menu on click outside */}
          <div 
            className="fixed inset-0 z-[998]" 
            onClick={toggle}
          />
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className={cn(
              "absolute left-full bottom-0 ml-4 mb-2 z-[999] w-max min-w-[280px]",
              // CHANGE THIS LINE: 
              // Use 'bg-popover' (if using shadcn variables) 
              // OR 'bg-white/90 dark:bg-[#121212]/95'
              "rounded-xl border-2 border-border bg-white/90 dark:bg-[#121212]/95 backdrop-blur-2xl shadow-2xl",
              "text-popover-foreground overflow-hidden origin-bottom-left",
              className
            )}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
/* ───────────────── group ───────────────── */

export function ProfileMenuGroup({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      {children}
    </div>
  )
}

/* ───────────────── item ───────────────── */

/* ───────────────── item ───────────────── */

export function ProfileMenuItem({
  children,
  className,
  onClick, // 1. Accept the onClick prop
}: React.PropsWithChildren<{ className?: string; onClick?: () => void }>) {
  return (
    <motion.div
      onClick={onClick} // 2. Pass it to the motion.div
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-white/5 transition-colors",
        className
      )}
    >
      {children}
    </motion.div>
  )
}