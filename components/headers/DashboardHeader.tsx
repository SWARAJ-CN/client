"use client";

import { Bell, Search, Settings, User } from "lucide-react";
import { usePathname } from "next/navigation";

const DashboardHeader = () => {
  const pathname = usePathname();
  const include: boolean = pathname.includes("profile") || pathname.includes('general') ||pathname.includes('security')

  return (
    <>
      <div className="min-h-[52px] w-full px-4 sm:px-6 md:px-[47.5px] mt-4 sm:mt-[22.5px] justify-between flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-2 bg-transparent">
       
        <div className="flex flex-col gap-[5.5px]">
          <span className="flex flex-row gap-1 text-[12px] font-semibold">
            <span className={include ? "text-white/70" : "text-slate-400"}>
              pages
            </span>
            <span className={include ? "text-white" : "text-black"}>
              {pathname
                .split("/")
                .map((part) =>
                  part ? part.charAt(0).toUpperCase() + part.slice(1) : ""
                 )
                .join("/")}
            </span>
          </span>
          <span
            className={`text-[14px] font-extrabold ${
              include ? "text-white" : "text-gray-700"
            }`}
          >
            {pathname === "/dashboard"
              ? "Dashboard"
              : pathname.replace("/dashboard/", "").charAt(0).toUpperCase() +
                pathname.replace("/dashboard/", "").slice(1)}
          </span>
        </div>


        <div className="w-full sm:w-auto h-auto min-h-[39.5px] flex flex-row items-center justify-between sm:justify-end gap-2 sm:gap-3">
          
          <div className="h-[39.5px] px-3 flex-1 sm:flex-none sm:w-48 lg:w-56 flex flex-row items-center gap-1.5 rounded-xl bg-white border border-gray-200 shadow">
            <Search size={14} className="text-gray-500 shrink-0" />
            <input
              type="text"
              placeholder="Type here..."
              className="outline-none border-none w-full h-full text-xs text-gray-700 placeholder:text-gray-400 bg-transparent"
            />
          </div>

         
          <div className="flex flex-row items-center gap-2 sm:gap-3 shrink-0">
            <button
              className={`cursor-pointer font-extrabold tracking-wide flex flex-row items-center text-[12px] gap-1 transition-colors ${
                include ? "text-white" : "text-gray-700"
              }`}
            >
              <User size={14} className={include ? "text-white" : "text-gray-700"} />
              <span className="hidden xs:inline">Sign in</span>
            </button>

            <Settings
              size={14}
              className={`cursor-pointer ${
                include ? "text-white" : "text-gray-700"
              }`}
            />

            <Bell
              size={14}
              className={`cursor-pointer ${
                include ? "text-white" : "text-gray-700"
              }`}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardHeader;