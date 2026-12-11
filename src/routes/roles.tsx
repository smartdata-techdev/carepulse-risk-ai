import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Search, UserPlus, ShieldCheck, ShieldAlert, ShieldOff, Trash2, Mail, Inbox } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader, EmptyState } from "@/components/dashboard/Card";
import { ActionMenu } from "@/components/dashboard/ActionMenu";
import { users as initialUsers, type UserAccount, type UserRole } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/roles")({
  head: () => ({ meta: [{ title: "Role Management — CarePulse Risk AI" }] }),
  component: RolesPage,
});

const roleColors: Record<UserRole, string> = {
  Admin: "bg-primary/10 text-primary ring-primary/20",
  Doctor: "bg-info/10 text-info ring-info/20",
  Nurse: "bg-success/10 text-success ring-success/20",
  Viewer: "bg-muted text-muted-foreground ring-border",
};

const statusColors: Record<string, string> = {
  active: "bg-success/10 text-success",
  suspended: "bg-destructive/10 text-destructive",
  invited: "bg-warning/10 text-warning",
};

function RolesPage() {
  const [list, setList] = useState<UserAccount[]>(initialUsers);
  const [q, setQ] = useState("");
  const [role, setRole] = useState<"all" | UserRole>("all");

  const filtered = useMemo(() => list.filter(u =>
    (role === "all" || u.role === role) &&
    (q === "" || u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()))
  ), [list, q, role]);

  function changeRole(u: UserAccount, r: UserRole) {
    setList(p => p.map(x => x.id === u.id ? { ...x, role: r } : x));
    toast.success(`${u.name} is now ${r}`);
  }
  function suspend(u: UserAccount) {
    setList(p => p.map(x => x.id === u.id ? { ...x, status: x.status === "suspended" ? "active" : "suspended" } : x));
    toast.success(`${u.name} ${u.status === "suspended" ? "reactivated" : "suspended"}`);
  }
  function remove(u: UserAccount) {
    if (!confirm(`Remove ${u.name}?`)) return;
    setList(p => p.filter(x => x.id !== u.id));
    toast.success(`${u.name} removed`);
  }

  return (
    <AppLayout>
      <PageHeader
        title="Role Management"
        subtitle={`${list.length} team members · manage access and permissions`}
        action={
          <button onClick={() => toast.success("Invitation sent")}
            className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition shadow-soft">
            <UserPlus className="h-4 w-4" /> Invite user
          </button>
        }
      />

      <div className="grid sm:grid-cols-4 gap-3 mb-4">
        {(["Admin", "Doctor", "Nurse", "Viewer"] as UserRole[]).map(r => (
          <div key={r} className="glass-card rounded-2xl p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">{r}s</div>
            <div className="text-2xl font-bold mt-1">{list.filter(u => u.role === r).length}</div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="p-4 flex flex-col md:flex-row gap-3 border-b border-border">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name or email…"
              className="w-full h-10 pl-10 pr-3 rounded-lg bg-muted/60 outline-none focus:bg-background border border-transparent focus:border-primary/40 text-sm transition"
            />
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-muted/60 p-1">
            {(["all", "Admin", "Doctor", "Nurse", "Viewer"] as const).map(r => (
              <button key={r} onClick={() => setRole(r as any)}
                className={cn("px-3 h-7 rounded-md text-xs font-medium transition",
                  role === r ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}>
                {r}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="p-6"><EmptyState icon={Inbox} title="No users found" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-muted-foreground uppercase tracking-wider bg-muted/30">
                  {["Name", "Email", "Role", "Status", "Last Login", ""].map(h =>
                    <th key={h} className="text-left font-medium px-4 py-3">{h}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id} className="border-t border-border hover:bg-accent/40 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={cn("h-9 w-9 rounded-lg bg-gradient-to-br flex items-center justify-center text-white text-xs font-bold", u.avatarColor)}>
                          {u.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                        </div>
                        <span className="font-semibold">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ring-1", roleColors[u.role])}>
                        <ShieldCheck className="h-3 w-3" /> {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn("inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium capitalize", statusColors[u.status])}>
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{u.lastLogin}</td>
                    <td className="px-4 py-3">
                      <ActionMenu items={[
                        { label: "Make Admin", icon: ShieldCheck, onSelect: () => changeRole(u, "Admin") },
                        { label: "Make Doctor", icon: ShieldCheck, onSelect: () => changeRole(u, "Doctor") },
                        { label: u.status === "suspended" ? "Reactivate" : "Suspend", icon: u.status === "suspended" ? ShieldCheck : ShieldOff, onSelect: () => suspend(u) },
                        { label: "Resend invite", icon: Mail, onSelect: () => toast.success(`Invite sent to ${u.email}`) },
                        { label: "Delete user", icon: Trash2, danger: true, onSelect: () => remove(u) },
                      ]}/>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
