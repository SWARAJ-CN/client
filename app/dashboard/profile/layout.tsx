"use client";

import React, { useEffect, useState } from "react";
import DashboardHeader from "@/components/headers/DashboardHeader";
import { asset } from "@/assets/assets";
import Image from "next/image";
import { Pencil } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";

interface ProfileLayoutProps {
  children: React.ReactNode;
}


export interface ProfileInfo {
   id: string;
  name: string;
  email: string;
  // image: string;
}

const NAV_LINKS = [
  { label: "Profile", href: "/dashboard/profile/profile" },
  { label: "Conversations", href: "/dashboard/profile/converstion" },
  { label: "Projects", href: "/dashboard/profile/projects" },
  { label: "Settings", href: "/dashboard/profile/settings" },
];

export default function ProfileLayout({ children }: ProfileLayoutProps) {
  const pathname = usePathname();

  const [userData,setUserData] = useState<ProfileInfo | null>(null)

  // const userData = {
  //   id: "1",
  //   name: "Esthera Jackson",
  //   email: "esthera@simmmple.com",
  //   image: asset.dummy,
  // };
    useEffect(() => {
      const getUser = async () => {
        try {
          const mongoId = localStorage.getItem("userId");
          if (!mongoId) return;
  
          const response = await fetch(`/api?mongoId=${mongoId}`);
          const data = await response.json();
          setUserData(data.user);
        } catch (error) {
          toast.error("unstable internet!!");
          console.log(error);
          
        }
      };
      getUser();
    }, []);

  return (
    <div className="p-3 sm:p-6 space-y-6 bg-transparent min-h-screen">
      <div className="relative mb-28 sm:mb-20 md:mb-16">
        
        <div className="relative min-h-[260px] sm:h-[300px] overflow-hidden w-full rounded-2xl bg-[#4FD1C5] p-2 sm:p-4 flex justify-between items-start">
           <div 
                  className="absolute w-[180%] h-[180%]  pointer-events-none"
                  style={{ transform: "rotate(-163.69deg)" }}
                >
                  <Image
                    src={asset.wave}
                    alt="Background Wave"
                    fill
                    priority
                    className=" object-center brightness-0 invert"
                  />
                </div>
          <DashboardHeader />
        </div>

       
        <div className="absolute -bottom-24 sm:-bottom-14 md:-bottom-10 left-3 right-3 sm:left-6 sm:right-6 bg-white/80 backdrop-blur-md rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-white/20">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 w-full md:w-auto">
            <div className="relative w-16 h-16 shrink-0">
              <div className="w-full h-full rounded-2xl bg-slate-200 overflow-hidden">
                <Image
                  alt="avatar"
                  src={asset.dummy}
                  className="w-full h-full object-cover"
                />
              </div>

              <button className="absolute -bottom-1 -right-1 z-10 flex items-center justify-center bg-white w-6 h-6 rounded shadow border border-slate-100 text-slate-600 hover:text-black cursor-pointer">
                <Pencil size={12} />
              </button>
            </div>

            <div className="min-w-0">
              <h1 className="text-lg font-bold text-slate-800 truncate">
                {userData?.name}
              </h1>
              <p className="text-sm text-slate-500 truncate">{userData?.email}</p>
            </div>
          </div>

         
          <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
            <div className="flex items-center justify-start sm:justify-center md:justify-end gap-1 sm:gap-2 p-1 rounded-xl bg-slate-100/60 sm:bg-transparent min-w-max">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 sm:px-4 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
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
      </div>

      <div className="h-fit rounded-xl space-y-4">
        {children}
      </div>
    </div>
  );
}