import { Navbar01 } from "@/components/ui/shadcn-io/navbar-01";
import Footers02 from "@/components/ui/shadcn-io/footers-02";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar01 />
      <main>{children}</main>
      <Footers02 />
    </>
  );
}
