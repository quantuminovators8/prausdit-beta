"use client";

import { useState, useCallback } from "react";
import { AdminHeader } from "@/components/admin/admin-header";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import type { DbUser } from "@/lib/types";

export function AdminShell({
  user,
  children,
}: {
  user: DbUser;
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = useCallback(() => setSidebarOpen((o) => !o), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar
        user={user}
        mobileOpen={sidebarOpen}
        onClose={closeSidebar}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <AdminHeader onToggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
