import { Bell, Search, Sun, Moon, Menu, ChevronDown, LogOut, User, Settings as SettingsIcon } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <button onClick={onMenu} className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg hover:bg-accent">
            <Menu className="h-5 w-5" />
          </button>
          <div className="relative hidden sm:block flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search patients, alerts, predictions…"
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-muted/60 border border-transparent focus:border-primary/40 focus:bg-background outline-none text-sm transition"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggle} className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-accent transition" aria-label="Toggle theme">
            {theme === "light" ? <Moon className="h-[18px] w-[18px]" /> : <Sun className="h-[18px] w-[18px]" />}
          </button>
          <button className="relative h-9 w-9 flex items-center justify-center rounded-lg hover:bg-accent transition">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-background" />
          </button>
          <div className="relative">
            <button onClick={() => setOpen(o => !o)} className="flex items-center gap-2 pl-1.5 pr-2 py-1.5 rounded-xl hover:bg-accent transition">
              <div className="h-7 w-7 rounded-lg gradient-hero flex items-center justify-center text-white text-xs font-bold">DR</div>
              <div className="hidden md:block leading-tight text-left">
                <div className="text-xs font-semibold">Dr. Reyes</div>
                <div className="text-[10px] text-muted-foreground">Cardiology</div>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            <div className={cn(
              "absolute right-0 top-full mt-2 w-56 glass-card rounded-xl p-1.5 origin-top-right transition",
              open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
            )}>
              <div className="px-3 py-2 border-b border-border">
                <div className="text-sm font-semibold">Dr. Elena Reyes</div>
                <div className="text-xs text-muted-foreground">elena@carepulse.ai</div>
              </div>
              <MenuItem icon={User} label="My profile" />
              <MenuItem icon={SettingsIcon} label="Settings" to="/settings" />
              <Link to="/" onClick={() => setOpen(false)}>
                <MenuItem icon={LogOut} label="Sign out" danger />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MenuItem({ icon: Icon, label, danger, to }: { icon: any; label: string; danger?: boolean; to?: string }) {
  const inner = (
    <div className={cn("flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm cursor-pointer transition",
      danger ? "text-destructive hover:bg-destructive/10" : "hover:bg-accent")}>
      <Icon className="h-4 w-4" />
      {label}
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
}
