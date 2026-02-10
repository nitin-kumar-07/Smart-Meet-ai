import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

async function signIn(formData: FormData) {
  "use server";
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  await auth.signInWithEmailAndPassword({ email, password });
  redirect("/dashboard");
}

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form
        action={signIn}
        className="w-full max-w-md space-y-4 rounded-lg border bg-card p-6"
      >
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <Input type="email" name="email" placeholder="you@example.com" required />
        <Input type="password" name="password" placeholder="••••••••" required />
        <Button className="w-full" type="submit">
          Continue
        </Button>
        <Button
          className="w-full"
          variant="outline"
          formAction={async () => {
            "use server";
            await auth.signInWithOAuth({ provider: "google" });
          }}
        >
          Continue with Google
        </Button>
        <Button
          className="w-full"
          variant="outline"
          formAction={async () => {
            "use server";
            await auth.signInWithOAuth({ provider: "github" });
          }}
        >
          Continue with GitHub
        </Button>
        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link className="underline" href="/(auth)/sign-up">
            Sign up
          </Link>
        </p>
      </form>
    </main>
  );
}

