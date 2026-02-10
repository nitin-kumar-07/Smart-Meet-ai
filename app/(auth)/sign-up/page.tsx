import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

async function signUp(formData: FormData) {
  "use server";
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  await auth.signUpWithEmailAndPassword({ email, password });
  redirect("/dashboard");
}

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form
        action={signUp}
        className="w-full max-w-md space-y-4 rounded-lg border bg-card p-6"
      >
        <h1 className="text-2xl font-semibold">Create account</h1>
        <Input type="email" name="email" placeholder="you@example.com" required />
        <Input type="password" name="password" placeholder="••••••••" required />
        <Button className="w-full" type="submit">
          Continue
        </Button>
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link className="underline" href="/(auth)/sign-in">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}

