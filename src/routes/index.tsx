import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({ component: Landing });

function Landing() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-info/15 blur-[120px]" />
      </div>

      <header className="px-6 py-5 flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl gradient-hero flex items-center justify-center shadow-glow">
            <Activity className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-lg">CarePulse <span className="text-primary">Risk AI</span></span>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login" className="text-sm font-medium px-4 py-2 rounded-lg hover:bg-accent transition">Sign in</Link>
          <Link to="/register" className="text-sm font-semibold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition">Get started</Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24 pb-16 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI-powered clinical intelligence
          </div>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Real-time patient risk,<br />
            <span className="bg-gradient-to-r from-primary via-info to-primary bg-clip-text text-transparent">
              predicted before it happens.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
            CarePulse Risk AI gives clinicians an explainable, always-on picture of every patient — so the team intervenes early, not late.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/dashboard" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-glow hover:opacity-90 transition">
              Open dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card font-semibold hover:bg-accent transition">
              Sign in
            </Link>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="mt-16 grid gap-4 md:grid-cols-3 text-left">
          {[
            { icon: Activity, title: "Live vitals", desc: "Continuous streams from every monitored bed." },
            { icon: ShieldCheck, title: "Explainable AI", desc: "SHAP-based reasoning for every prediction." },
            { icon: Sparkles, title: "Early warning", desc: "Detect deterioration up to 8 hours sooner." },
          ].map(f => (
            <div key={f.title} className="glass-card rounded-2xl p-5">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
