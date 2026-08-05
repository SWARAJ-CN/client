"use client";

import React from "react";
import Sidebar from "@/components/Dashboard/common/sidebar";
import DashboardHeader from "@/components/headers/DashboardHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid h-screen w-full grid-cols-[64px_1fr] md:grid-cols-[64px_1fr] lg:grid-cols-[266.5px_1fr] bg-[#E2E8F0]">
        <Sidebar />
      <main className="overflow-y-scroll [&::-webkit-scrollbar]:hidden bg-background">
         <DashboardHeader/>
        {children}
      </main>

    </div>
  );
}