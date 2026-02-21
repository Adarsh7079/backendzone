import Sidebar from "@/components/layout/sidebar/Sidebar";

export default function InnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen">
      {/* Fixed Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-[10%] z-[100]">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className=" md:ml-[5%] h-screen rounded-2xl bg-background ">
        {children}
      </main>
    </div>
  );
}
