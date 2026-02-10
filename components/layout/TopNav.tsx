import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";

async function signOut() {
  "use server";
  await auth.signOut();
}

export async function TopNav() {
  const session = await auth.getSession();

  return (
    <header className="flex h-14 items-center justify-between border-b px-4 lg:px-8">
      <Link href="/dashboard" className="font-semibold">
        Meet AI
      </Link>
      <div className="flex items-center gap-3">
        {session && (
          <form action={signOut}>
            <Button variant="outline" size="sm" type="submit">
              Logout
            </Button>
          </form>
        )}
      </div>
    </header>
  );
}

