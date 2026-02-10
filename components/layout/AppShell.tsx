import type { ReactNode } from "react";
import { TopNav } from "./TopNav";
import { Sidebar } from "./Sidebar";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function AppShell({ children }: { children: ReactNode }) {
  const pathname = (await headers()).get("x-invoke-path") ?? "";
  const isAppRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/meetings") ||
    pathname.startsWith("/account");

  if (!isAppRoute) return <>{children}</>;

  // Ensure session for protected shell
  await auth.getSession();

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        {/* @ts-expect-error Server Component */}
        <TopNav />
        <main className="flex-1 px-4 py-4 lg:px-8 lg:py-6">{children}</main>
      </div>
    </div>
  );
}

