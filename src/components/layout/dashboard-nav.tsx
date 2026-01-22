"use client";

import { LayoutDashboard, CheckSquare, Users, Activity } from "lucide-react";
import { Sidebar } from "./sidebar";

export function DashboardNav() {
  return (
    <Sidebar.Nav>
      <Sidebar.NavItem href="/dashboard" icon={LayoutDashboard}>
        Dashboard
      </Sidebar.NavItem>
      <Sidebar.NavItem href="/tasks" icon={CheckSquare}>
        Tasks
      </Sidebar.NavItem>
      <Sidebar.NavItem href="/users" icon={Users}>
        Usuários
      </Sidebar.NavItem>
      <Sidebar.NavItem href="/coverage" icon={Activity}>
        Coverage
      </Sidebar.NavItem>
    </Sidebar.Nav>
  );
}
