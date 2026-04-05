import { Menu, Sun, Moon, Eye } from "lucide-react";
import { useFinanceStore } from "@/store/financeStore";

interface NavbarProps {
  title: string;
}

export function Navbar({ title }: NavbarProps) {
  const { role, setRole, darkMode, toggleDarkMode, toggleSidebar } = useFinanceStore();
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-sm px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="lg:hidden text-muted-foreground hover:text-foreground">
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold sm:text-xl">{title}</h1>
        {role === "viewer" && (
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            <Eye className="h-3 w-3" /> Read-only
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <span className="hidden md:block text-sm text-muted-foreground">{today}</span>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value as "viewer" | "admin")}
          className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={toggleDarkMode}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground transition-colors"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
