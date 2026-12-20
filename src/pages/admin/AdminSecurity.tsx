import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { logAdminActivity } from "@/lib/adminActivity";

export default function AdminSecurity() {
  const { user, session, isSuperAdmin } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  const updatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) return toast.error("Use at least 8 characters");
    if (password !== confirm) return toast.error("Passwords do not match");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return toast.error(error.message);
    await logAdminActivity({ action: "password_change", entity: "auth", summary: "Owner password updated" });
    setPassword("");
    setConfirm("");
    toast.success("Password updated");
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D99B38]">Owner</p>
          <h1 className="mt-2 text-3xl font-semibold">Security Settings</h1>
      </header>
      <dl className="grid gap-4 rounded-2xl border border-[#C88A2E]/20 bg-[#131820] p-5 sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/55">Signed in as</dt>
          <dd className="mt-1 font-mono text-sm">{user?.email}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/55">Role</dt>
          <dd className="mt-1">{isSuperAdmin ? "Super admin" : "none"}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/55">Last sign-in</dt>
          <dd className="mt-1 font-mono text-sm">{user?.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleString() : "—"}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/55">Session expires</dt>
          <dd className="mt-1 font-mono text-sm">
            {session?.expires_at ? new Date(session.expires_at * 1000).toLocaleString() : "—"}
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/55">Public sign-up</dt>
          <dd className="mt-1">Disabled on /auth</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-[#F4EFE4]/55">Admin access</dt>
          <dd className="mt-1">super_admin only</dd>
        </div>
      </dl>

      <form onSubmit={updatePassword} className="max-w-md space-y-4 rounded-2xl border border-[#C88A2E]/20 bg-[#131820] p-5">
        <h2 className="text-lg font-semibold">New admin password</h2>
        <div className="space-y-2">
          <Label htmlFor="new-password">New password</Label>
          <Input id="new-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="border-[#C88A2E]/20 bg-[#0B0E11]" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirm-password">Confirm password</Label>
          <Input id="confirm-password" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="border-[#C88A2E]/20 bg-[#0B0E11]" />
        </div>
        <Button type="submit" disabled={busy} className="bg-[#f99532] text-[#0e0d0c] hover:bg-[#C88A2E]">
          Save password
        </Button>
      </form>
      <Button
        variant="outline"
        className="border-[#f99532]/40 bg-transparent text-[#f4efe6]"
        onClick={async () => {
          if (!user?.email) return;
          const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
            redirectTo: `${window.location.origin}/reset-password`,
          });
          if (error) return toast.error(error.message);
          toast.success("Password reset link sent");
        }}
      >
        Send password reset link
      </Button>
    </div>
  );
}
