"use client";

import { Sidebar } from "./sidebar";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { DashboardNav } from "./dashboard-nav";

interface DashboardSidebarProps {
    children: React.ReactNode;
}

export function DashboardSidebar({ children }: DashboardSidebarProps) {
    return (
        <Sidebar>
            <Sidebar.Header>
                <Logo />
            </Sidebar.Header>

            <DashboardNav />

            <Sidebar.Footer>
                <div className="flex items-center gap-2">
                    <div className="flex-1 min-w-0">
                        <UserMenu />
                    </div>
                    <div className="shrink-0">
                        <ThemeToggle />
                    </div>
                </div>
            </Sidebar.Footer>

            <Sidebar.Content className="bg-background">
                {/* Mobile Header */}
                <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 lg:hidden">
                    <Sidebar.Toggle />
                    <Logo />
                    <div className="flex-1" />
                    <ThemeToggle />
                </header>

                {/* Main Content */}
                <div className="p-4 lg:p-6">{children}</div>
            </Sidebar.Content>
        </Sidebar>
    );
}
