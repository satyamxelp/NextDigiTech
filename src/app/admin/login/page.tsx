import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { LogoMark } from "@/components/site/logo";
import { getAdmin } from "@/lib/auth/session";

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-ink-900 p-8">
        <LogoMark className="size-10" />
        <h1 className="mt-6 text-2xl font-semibold">Admin sign in</h1>
        <p className="mt-2 mb-7 text-sm text-slate-400">NEXT DIGITECH staff only.</p>
        <LoginForm />
      </div>
    </main>
  );
}
