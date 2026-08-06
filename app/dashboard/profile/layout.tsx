"use client";

import React from "react";
import DashboardHeader from "@/components/headers/DashboardHeader";
import { asset } from "@/assets/assets";
import Image from "next/image";
import { Pencil } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface ProfileLayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { label: "Profile", href: "/dashboard/profile/profile" },
  { label: "Conversations", href: "/dashboard/profile/converstion" },
  { label: "Projects", href: "/dashboard/profile/projects" },
  { label: "Settings", href: "/dashboard/profile/settings" },
];

export default function ProfileLayout({ children }: ProfileLayoutProps) {
  const pathname = usePathname();

  const userData = {
    id: "1",
    name: "Esthera Jackson",
    email: "esthera@simmmple.com",
    image: asset.dummy,
  };

  return (
    <div className="p-6 space-y-6 bg-transparent min-h-screen">
      <div className="relative mb-16">
        <div className="h-[300px] w-full rounded-2xl bg-[#4FD1C5] p-4 flex justify-between items-start">
          <DashboardHeader />
        </div>

        <div className="absolute -bottom-10 left-6 right-6 bg-white/80 backdrop-blur-md rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <div className="w-full h-full rounded-2xl bg-slate-200 overflow-hidden">
                <Image
                  alt="avatar"
                  src={userData.image}
                  className="w-full h-full object-cover"
                />
              </div>

              <button className="absolute -bottom-1 -right-1 z-10 flex items-center justify-center bg-white w-6 h-6 rounded shadow border border-slate-100 text-slate-600 hover:text-black cursor-pointer">
                <Pencil size={12} />
              </button>
            </div>

            <div>
              <h1 className="text-lg font-bold text-slate-800">
                {userData.name}
              </h1>
              <p className="text-sm text-slate-500">{userData.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-xl">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    isActive
                      ? "bg-white shadow-sm border border-slate-200 text-slate-800"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="h-fit  rounded-xl space-y-4 ">
        {children}
      </div>
    </div>
  );
}