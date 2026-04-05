import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart3, LayoutDashboard, ArrowRightLeft, Lightbulb, X, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useFinanceStore } from "@/store/financeStore";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Transactions", path: "/transactions", icon: ArrowRightLeft },
  { label: "Insights", path: "/insights", icon: Lightbulb },
];

export function AppSidebar() {
  const { role, sidebarOpen, sidebarCollapsed, toggleSidebar, toggleSidebarCollapsed } = useFinanceStore();
  const location = useLocation();

  return (
    <>
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-full flex-col bg-sidebar-bg text-sidebar-fg border-r border-border transition-all duration-300 lg:translate-x-0 lg:static lg:z-auto lg:min-h-screen lg:h-auto",
          sidebarCollapsed ? "lg:w-[68px]" : "w-60",
          sidebarOpen ? "translate-x-0 w-60" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-6">
          <div className={cn("flex items-center gap-2.5 overflow-hidden", sidebarCollapsed && "lg:justify-center")}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent">
              <BarChart3 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className={cn(
              "text-lg font-bold tracking-tight whitespace-nowrap transition-opacity duration-200",
              sidebarCollapsed ? "lg:opacity-0 lg:w-0 lg:hidden" : "opacity-100"
            )}>
              FinTrack
            </span>
          </div>
          <button onClick={toggleSidebar} className="lg:hidden text-sidebar-fg/60 hover:text-sidebar-fg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => sidebarOpen && toggleSidebar()}
              title={sidebarCollapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                sidebarCollapsed && "lg:justify-center lg:px-0",
                location.pathname === item.path
                  ? "bg-sidebar-accent text-primary-foreground shadow-sm"
                  : "text-sidebar-fg/70 hover:bg-sidebar-muted hover:text-sidebar-fg"
              )}
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" />
              <span className={cn(
                "whitespace-nowrap transition-opacity duration-200",
                sidebarCollapsed ? "lg:opacity-0 lg:w-0 lg:hidden" : "opacity-100"
              )}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-3 border-t border-sidebar-muted space-y-3">
          {/* Role badge */}
          <div className={cn("flex", sidebarCollapsed ? "lg:justify-center" : "")}>
            <div className={cn(
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors duration-200",
              sidebarCollapsed && "lg:px-1.5",
              role === "admin" ? "bg-sidebar-accent/20 text-sidebar-accent" : "bg-sidebar-muted text-sidebar-fg/60"
            )}>
              {sidebarCollapsed ? (
                <span className="hidden lg:inline">{role === "admin" ? "A" : "V"}</span>
              ) : null}
              <span className={cn(sidebarCollapsed && "lg:hidden")}>
                {role === "admin" ? "Admin" : "Viewer"}
              </span>
            </div>
          </div>

          {/* Collapse toggle — desktop only */}
          <button
            onClick={toggleSidebarCollapsed}
            className={cn(
              "hidden lg:flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-fg/50 hover:text-sidebar-fg hover:bg-sidebar-muted transition-all duration-200",
              sidebarCollapsed && "justify-center px-0"
            )}
          >
            {sidebarCollapsed ? (
              <ChevronsRight className="h-4 w-4 shrink-0" />
            ) : (
              <>
                <ChevronsLeft className="h-4 w-4 shrink-0" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
