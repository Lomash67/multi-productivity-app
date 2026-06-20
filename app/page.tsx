"use client";

import {
  Bot,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Columns3,
  FileText,
  LayoutDashboard,
  Library,
  Palette,
  PenLine,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const menuGroups = [
  {
    label: "Workspace",
    items: [
      {
        label: "Dashboard",
        icon: LayoutDashboard,
        color: "text-sky-500",
        bg: "bg-sky-100",
        active: true,
      },
      {
        label: "AI Assistant",
        icon: Bot,
        color: "text-violet-500",
        bg: "bg-violet-100",
      },
      {
        label: "Calendar",
        icon: CalendarDays,
        color: "text-emerald-500",
        bg: "bg-emerald-100",
      },
    ],
  },
  {
    label: "Create",
    items: [
      {
        label: "Task / Kanban",
        icon: Columns3,
        color: "text-amber-500",
        bg: "bg-amber-100",
      },
      {
        label: "Notes",
        icon: FileText,
        color: "text-[hsl(var(--accent-coral))]",
        bg: "bg-[hsl(var(--coral-soft))]",
      },
      {
        label: "Whiteboard",
        icon: PenLine,
        color: "text-teal-500",
        bg: "bg-teal-100",
      },
      {
        label: "Pages / Spaces",
        icon: Library,
        color: "text-indigo-500",
        bg: "bg-indigo-100",
      },
      {
        label: "AI Template Builder",
        icon: Sparkles,
        color: "text-rose-500",
        bg: "bg-rose-100",
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        label: "Settings",
        icon: Settings,
        color: "text-slate-500",
        bg: "bg-slate-100",
      },
    ],
  },
];

const quickStats = [
  { label: "Open tasks", value: "18", detail: "5 due this week" },
  { label: "Active spaces", value: "7", detail: "2 shared with team" },
  { label: "AI drafts", value: "12", detail: "Ready to refine" },
];

const boardCards = [
  {
    title: "Launch notes",
    type: "Notes",
    accent: "bg-[hsl(var(--accent-coral))]",
  },
  {
    title: "Sprint board",
    type: "Kanban",
    accent: "bg-[hsl(var(--accent-amber))]",
  },
  {
    title: "Product map",
    type: "Whiteboard",
    accent: "bg-[hsl(var(--accent-teal))]",
  },
];

export default function Home() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen overflow-hidden">
        <aside
          className={cn(
            "flex shrink-0 flex-col border-r border-border bg-sidebar px-2.5 py-3 shadow-[8px_0_30px_rgba(51,47,40,0.05)] transition-all duration-300",
            isCollapsed ? "w-[72px]" : "w-[248px]"
          )}
          aria-label="Primary navigation"
        >
          <div
            className={cn(
              "flex h-10 items-center gap-2.5",
              isCollapsed ? "justify-center" : "justify-between"
            )}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[hsl(var(--accent-sage))] text-[hsl(var(--sage-ink))] shadow-sm">
                <Palette className="h-5 w-5" aria-hidden="true" />
              </div>
              {!isCollapsed && (
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold leading-5 text-foreground">
                    MPro Studio
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    Think, plan, create
                  </p>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 rounded-lg"
                onClick={() => setIsCollapsed(true)}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>

          {isCollapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="mx-auto mt-2 h-7 w-7 rounded-lg"
              onClick={() => setIsCollapsed(false)}
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}

          <nav className="mt-5 flex flex-1 flex-col gap-4">
            {menuGroups.map((group) => (
              <div key={group.label} className="space-y-1">
                {!isCollapsed && (
                  <p className="px-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground/75">
                    {group.label}
                  </p>
                )}

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.label}
                        type="button"
                        title={item.label}
                        aria-label={item.label}
                        className={cn(
                          "group flex h-9 w-full items-center gap-2.5 rounded-lg px-2 text-left text-[0.82rem] font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
                          item.active &&
                            "bg-[hsl(var(--accent-sage))] text-[hsl(var(--sage-ink))] shadow-sm",
                          isCollapsed && "justify-center px-0"
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-7 w-7 shrink-0 place-items-center rounded-lg transition-colors",
                            item.bg
                          )}
                        >
                          <Icon
                            className={cn("h-3.5 w-3.5", item.color)}
                            aria-hidden="true"
                          />
                        </span>
                        {!isCollapsed && (
                          <span className="min-w-0 flex-1 truncate">
                            {item.label}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          <footer
            className={cn(
              "mt-3 rounded-lg border border-border bg-card p-2.5",
              isCollapsed && "grid place-items-center p-2"
            )}
          >
            {isCollapsed ? (
              <Sparkles
                className="h-5 w-5 text-[hsl(var(--accent-coral))]"
                aria-label="Workspace plan"
              />
            ) : (
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Fresh workspace
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Personal plan with AI boards and calm focus tools.
                  </p>
                </div>
                <Button className="h-7 w-full rounded-lg bg-[hsl(var(--primary))] text-xs">
                  Upgrade space
                </Button>
              </div>
            )}
          </footer>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex min-h-16 items-center justify-between gap-4 border-b border-border bg-background/85 px-5 backdrop-blur">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                Dashboard
              </p>
              <h1 className="truncate text-xl font-semibold text-foreground">
                Welcome back to your workspace
              </h1>
            </div>
            <div className="hidden min-w-[240px] items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground md:flex">
              <Search className="h-4 w-4 text-[hsl(var(--accent-sky))]" />
              <span>Search notes, boards, tasks...</span>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-auto px-5 py-6">
            <section className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
              <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[hsl(var(--sage-ink))]">
                      Today&apos;s focus
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-foreground">
                      Shape the product workspace
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                      Bring notes, tasks, whiteboards, and AI templates into one
                      calm command center for your team.
                    </p>
                  </div>
                  <Button className="rounded-lg bg-[hsl(var(--primary))]">
                    New page
                  </Button>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {quickStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-border bg-[hsl(var(--surface-muted))] p-4"
                    >
                      <p className="text-xs font-medium text-muted-foreground">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-2xl font-semibold text-foreground">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-foreground">
                    AI Assistant
                  </h2>
                  <Bot
                    className="h-5 w-5 text-[hsl(var(--accent-violet))]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Draft meeting summaries, transform sticky notes into tasks,
                  and create reusable templates from rough ideas.
                </p>
                <div className="mt-5 rounded-lg bg-[hsl(var(--accent-violet-soft))] p-4 text-sm text-[hsl(var(--violet-ink))]">
                  Try: &quot;Turn this product idea into a launch checklist.&quot;
                </div>
              </div>
            </section>

            <section className="mt-5 grid gap-4 lg:grid-cols-3">
              {boardCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-lg border border-border bg-card p-4 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn("h-3 w-3 rounded-full", card.accent)}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-medium text-muted-foreground">
                      {card.type}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <div className="mt-4 space-y-2">
                    <div className="h-2 rounded-full bg-[hsl(var(--surface-muted))]" />
                    <div className="h-2 w-3/4 rounded-full bg-[hsl(var(--surface-muted))]" />
                  </div>
                </article>
              ))}
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
