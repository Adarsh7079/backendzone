import Sidebar from "@/components/layout/sidebar/Sidebar";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-zinc-50 dark:bg-black">
      {/* SIDEBAR: 
        - Hidden on mobile/small tablets 
        - Fixed 80px (Icon only) on small laptops 
        - 240px on large screens 
      */}
      <aside className="hidden md:flex md:w-[80px] lg:w-[80px] h-full flex-col ">
        <Sidebar />
      </aside>

      {/* MAIN CONTENT: 
        - Takes remaining space
        - Added padding so your Profile Card doesn't touch the edges
      */}
      <main className="flex-1 h-full overflow-hidden relative">
        <div className="h-full w-full p-4 md:p-6 lg:p-8 flex items-center justify-center">
          {children}
        </div>
      </main>
    </div>
  );
}