import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Loader2, ShieldCheck } from "lucide-react";
import { Seo } from "@/components/Seo";

const schema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(6).max(72),
});

export default function Auth() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const rawNext = params.get("next") ?? "";
  const nextPath = /^\/(?!\/)/.test(rawNext) ? rawNext : "/admin";
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && user) {
      if (nextPath.startsWith("/.lovable/")) window.location.href = nextPath;
      else nav(nextPath, { replace: true });
    }
  }, [user, loading, nav, nextPath]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "forgot") {
      const parsedEmail = z.string().trim().email().max(255).safeParse(email);
      if (!parsedEmail.success) {
        toast.error("Enter a valid email");
        return;
      }
      setBusy(true);
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(parsedEmail.data, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        toast.success("Password reset link sent. Check your email.");
        setMode("signin");
      } catch (err: any) {
        toast.error(err.message ?? "Could not send reset email");
      } finally {
        setBusy(false);
      }
      return;
    }
    const parsed = schema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: { emailRedirectTo: `${window.location.origin}${nextPath}` },
        });
        if (error) throw error;
        toast.success("Account created. Check your email to confirm, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });
        if (error) throw error;
        toast.success("Welcome back");
      }
    } catch (err: any) {
      toast.error(err.message ?? "Authentication failed");
    } finally {
      setBusy(false);
    }
  };

  const heading =
    mode === "signin" ? "Admin Sign In" : mode === "signup" ? "Create Account" : "Reset Password";

  return (
    <div className="relative min-h-screen flex items-center justify-center px-5 py-16 bg-neutral-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 0%, hsl(18 95% 55% / 0.16), transparent 70%), radial-gradient(50% 40% at 50% 100%, hsl(352 70% 40% / 0.12), transparent 70%)",
        }}
      />

      <Seo
        title="Admin Sign In | ADNEX"
        description="Private sign-in for the ADNEX admin and investor tools."
        path="/auth"
        noindex
      />
      <div className="relative w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="font-display text-3xl tracking-[0.35em] text-gradient-fire">
            ADNEX
          </Link>
          <p className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-display uppercase tracking-[0.3em] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Secure Area
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-neutral-900/80 backdrop-blur-xl p-8 shadow-[0_30px_80px_-30px_hsl(10_60%_2%/0.95)]">
          <h1 className="font-display text-xl uppercase tracking-[0.2em] text-foreground mb-6 text-center">
            {heading}
          </h1>

          <form onSubmit={submit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-12 rounded-lg border-white/10 bg-white/[0.03] px-4 focus-visible:ring-primary"
              />
            </div>
            {mode !== "forgot" && (
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="h-12 rounded-lg border-white/10 bg-white/[0.03] px-4 focus-visible:ring-primary"
                />
              </div>
            )}
            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-gradient-fire py-3.5 font-display text-xs uppercase tracking-[0.25em] text-primary-foreground hover:shadow-fire transition-all disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "signin" ? "Sign In" : mode === "signup" ? "Create Account" : "Send Reset Link"}
            </button>
          </form>

          <div className="mt-6 space-y-2 text-center">
            {mode === "signin" && (
              <button
                type="button"
                onClick={() => setMode("forgot")}
                className="block w-full text-xs text-muted-foreground hover:text-primary transition"
              >
                Forgot your password?
              </button>
            )}
            <button
              type="button"
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="block w-full text-xs text-muted-foreground hover:text-primary transition"
            >
              {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>

        <Link
          to="/"
          className="mt-6 block text-center text-[11px] uppercase tracking-[0.25em] text-muted-foreground hover:text-primary transition"
        >
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
