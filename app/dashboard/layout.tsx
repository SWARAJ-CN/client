"use client";

import React from "react";
import Sidebar from "@/components/Dashboard/common/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid h-screen w-full grid-cols-[64px_1fr] md:grid-cols-[64px_1fr] lg:grid-cols-[266.5px_1fr]">
      {/* Sidebar Container */}
      <aside>
        <Sidebar />
      </aside>

      {/* Main Content Area */}
      <main className="overflow-y-auto p-6 bg-background">
        {children}
      </main>
    </div>
  );
}