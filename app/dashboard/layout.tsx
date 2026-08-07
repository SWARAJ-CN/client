"use client";

import React, { useEffect } from "react";
import Sidebar from "@/app/dashboard/_common/sidebar";
import DashboardHeader from "@/components/headers/DashboardHeader";
import { usePathname, useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/register");
    }
  }, [router]);

  return (
    <div className="grid h-screen w-full grid-cols-[64px_1fr] md:grid-cols-[64px_1fr] lg:grid-cols-[266.5px_1fr] bg-[#E2E8F0]">
      <Sidebar />

      <main className="overflow-y-scroll [&::-webkit-scrollbar]:hidden bg-[#E2E8F0]">
        {!pathname.includes("profile") ||!pathname.includes("general") || !pathname.includes("security")    && <DashboardHeader />}
        {children}
      </main>
    </div>
  );
}