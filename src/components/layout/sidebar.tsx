"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

// Sidebar Context
interface SidebarContextValue {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebar() {
    const context = React.useContext(SidebarContext);
    if (!context) {
        throw new Error("Sidebar components must be used within a Sidebar");
    }
    return context;
}

// Main Sidebar Component (Composition Root)
interface SidebarProps {
    children: React.ReactNode;
    className?: string;
}

function SidebarRoot({ children, className }: SidebarProps) {
    const [isOpen, setIsOpen] = React.useState(false);

    // Separate sidebar items from main content
    const sidebarItems: React.ReactNode[] = [];
    let mainContent: React.ReactNode = null;

    React.Children.forEach(children, (child) => {
        if (React.isValidElement(child)) {
            // Check if it's the Content component
            if (child.type === SidebarContent) {
                mainContent = child;
            } else {
                sidebarItems.push(child);
            }
        }
    });

    return (
        <SidebarContext.Provider value={{ isOpen, setIsOpen }}>
            <div className={cn("flex min-h-screen", className)}>
                {/* Desktop Sidebar */}
                <aside className="hidden w-64 shrink-0 border-r border-border bg-sidebar lg:block">
                    <div className="flex h-full flex-col">{sidebarItems}</div>
                </aside>

                {/* Mobile Sidebar */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetContent side="left" className="w-64 p-0 bg-sidebar">
                        <div className="flex h-full flex-col">{sidebarItems}</div>
                    </SheetContent>
                </Sheet>

                {/* Main Content Area */}
                {mainContent}
            </div>
        </SidebarContext.Provider>
    );
}

// Sidebar Header
interface SidebarHeaderProps {
    children: React.ReactNode;
    className?: string;
}

function SidebarHeader({ children, className }: SidebarHeaderProps) {
    return (
        <div className={cn("flex h-16 shrink-0 items-center border-b border-border px-4", className)}>
            {children}
        </div>
    );
}

// Sidebar Nav
interface SidebarNavProps {
    children: React.ReactNode;
    className?: string;
}

function SidebarNav({ children, className }: SidebarNavProps) {
    return (
        <nav className={cn("flex-1 space-y-1 overflow-y-auto p-3", className)}>
            {children}
        </nav>
    );
}

// Sidebar Nav Item
interface SidebarNavItemProps {
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    children: React.ReactNode;
    className?: string;
}

function SidebarNavItem({ href, icon: Icon, children, className }: SidebarNavItemProps) {
    const pathname = usePathname();
    const { setIsOpen } = useSidebar();
    const isActive = pathname === href || pathname.startsWith(`${href}/`);

    return (
        <Link
            href={href}
            onClick={() => setIsOpen(false)}
            className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                className
            )}
        >
            <Icon className="h-5 w-5 shrink-0" />
            <span>{children}</span>
        </Link>
    );
}

// Sidebar Footer
interface SidebarFooterProps {
    children: React.ReactNode;
    className?: string;
}

function SidebarFooter({ children, className }: SidebarFooterProps) {
    return (
        <div className={cn("shrink-0 border-t border-border p-3", className)}>
            {children}
        </div>
    );
}

// Sidebar Toggle (for mobile)
function SidebarToggle({ className }: { className?: string }) {
    const { setIsOpen } = useSidebar();

    return (
        <Button
            variant="ghost"
            size="icon"
            className={cn("lg:hidden", className)}
            onClick={() => setIsOpen(true)}
        >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Abrir menu</span>
        </Button>
    );
}

// Sidebar Content (main area) - rendered outside the sidebar
interface SidebarContentProps {
    children: React.ReactNode;
    className?: string;
}

function SidebarContent({ children, className }: SidebarContentProps) {
    return (
        <main className={cn("flex-1 overflow-y-auto", className)}>
            {children}
        </main>
    );
}

// Export compound component
export const Sidebar = Object.assign(SidebarRoot, {
    Header: SidebarHeader,
    Nav: SidebarNav,
    NavItem: SidebarNavItem,
    Footer: SidebarFooter,
    Toggle: SidebarToggle,
    Content: SidebarContent,
});

export { useSidebar };
