import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, House, ListChecks, MessagesSquare } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home", icon: House, exact: true },
  { to: "/learn", label: "Learn", icon: BookOpen, exact: false },
  { to: "/scenarios", label: "Scenarios", icon: MessagesSquare, exact: false },
  { to: "/practice", label: "Practice", icon: ListChecks, exact: false },
] as const;

function isActive(pathname: string, to: string, exact: boolean) {
  if (exact) return pathname === to;
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex size-7 items-center justify-center rounded-md bg-elevated shadow-[var(--shadow-border)]">
              <span className="flex gap-0.5">
                <span className="h-2.5 w-1.5 rounded-[2px] bg-muted/70" />
                <span className="h-2.5 w-1.5 rounded-[2px] bg-accent" />
                <span className="h-2.5 w-1.5 rounded-[2px] bg-muted/70" />
              </span>
            </span>
            <span className="font-display text-base font-medium tracking-tight">
              Ops Primer
            </span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = isActive(pathname, item.to, item.exact);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors duration-150",
                    active
                      ? "bg-elevated text-fg"
                      : "text-muted hover:bg-elevated/60 hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8 md:pb-16 md:pt-10">
        {children}
      </main>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
        aria-label="Mobile"
      >
        <ul className="grid grid-cols-4">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.to, item.exact);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex min-h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium",
                    active ? "text-accent" : "text-muted",
                  )}
                >
                  <Icon className="size-5" strokeWidth={active ? 2.2 : 1.8} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
