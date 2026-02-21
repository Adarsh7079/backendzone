import { ProblemsProvider } from "@/context/problemsContext";

export default function DsaLayout({ children }: { children: React.ReactNode }) {
  return <ProblemsProvider>{children}</ProblemsProvider>;
}
