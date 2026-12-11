import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Activity, Mail, Lock, ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — CarePulse Risk AI" }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your CarePulse account">
      <form onSubmit={(e) => {
        e.preventDefault(); setLoading(true);
        setTimeout(() => { toast.success("Signed in successfully"); nav({ to: "/dashboard" }); }, 700);
      }} className="space-y-4">
        <Field icon={Mail} type="email" label="Email" placeholder="doctor@hospital.com" required />
        <Field icon={Lock} type="password" label="Password" placeholder="••••••••" required />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="h-4 w-4 rounded border-border accent-primary" />
            <span className="text-muted-foreground">Remember me</span>
          </label>
          <a className="font-medium text-primary hover:underline cursor-pointer">Forgot password?</a>
        </div>
        <button disabled={loading} className="w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition disabled:opacity-60">
          {loading ? "Signing in…" : <>Sign in <ArrowRight className="h-4 w-4" /></>}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to CarePulse? <Link to="/register" className="font-semibold text-primary hover:underline">Create an account</Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden gradient-hero">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md">
        <div className="text-center mb-6 text-white">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
            <Activity className="h-6 w-6" strokeWidth={2.5} />
          </div>
          <h1 className="mt-4 text-2xl font-bold">CarePulse Risk AI</h1>
          <p className="text-sm text-white/80">Clinical Decision Support</p>
        </div>
        <div className="rounded-3xl bg-card p-7 shadow-elegant">
          <h2 className="text-xl font-bold">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}

export function Field({ icon: Icon, label, ...props }: { icon: any; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold text-foreground">{label}</label>
      <div className="relative mt-1.5">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input {...props} className="w-full h-11 pl-10 pr-4 rounded-xl bg-muted/60 border border-transparent focus:border-primary/50 focus:bg-background outline-none text-sm transition" />
      </div>
    </div>
  );
}
