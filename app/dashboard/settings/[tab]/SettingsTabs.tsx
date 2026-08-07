"use client";

import { asset } from "@/assets/assets";
import DashboardHeader from "@/components/headers/DashboardHeader";

import { Pencil, Save } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { tabs } from "../_config/tabs";
import { useSettings } from "../_context/SettingsContext";
interface UserData {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
}
const SettingsTabs = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const pathname = usePathname();
  const { formData } = useSettings();

  useEffect(() => {
    const getUser = async () => {
      try {
        const mongoId = localStorage.getItem("userId");
        if (!mongoId) return;

        const response = await fetch(`/api?mongoId=${mongoId}`);
        const data = await response.json();
        setUserData(data.user);
      }catch{
        toast.error("unstable internet!!");
        // console.log(error);
      }
    };
    getUser();
  }, []);

  const handleSaveAll = () => {
    console.log("Entire Settings Form Data:", formData);
    toast.success("Settings logged to console!");
  };

  return (
    <div className="w-full space-y-6 ">
    
      <div className="relative mt-8 px-5 mb-28 sm:mb-20 md:mb-16">
       
        <div className="relative min-h-[220px] sm:min-h-[260px] md:h-[300px] overflow-hidden w-full rounded-2xl bg-[#4FD1C5] p-3 sm:p-4 flex justify-between items-start">
          <div
            className="absolute w-[200%] sm:w-[180%] h-[200%] sm:h-[180%] pointer-events-none"
            style={{ transform: "rotate(-163.69deg)" }}
          >
            <Image
              src={asset.wave}
              alt="Background Wave"
              fill
              priority
              className="object-center brightness-0 invert"
            />
          </div>
          <DashboardHeader />
        </div>

       
        <div className="absolute  -bottom-24 sm:-bottom-14 md:-bottom-10 left-3 right-3 sm:left-6 sm:right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm border border-white/20 md:w-md">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 w-full md:w-auto">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0">
              <div className="w-full h-full rounded-2xl bg-slate-200 overflow-hidden">
                <Image
                  alt="avatar"
                  src={userData?.avatar || asset.dummy}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
              <button className="absolute -bottom-1 -right-1 z-10 flex items-center justify-center bg-white w-6 h-6 rounded shadow border border-slate-100 text-slate-600 hover:text-black cursor-pointer">
                <Pencil size={12} />
              </button>
            </div>

            <div className="min-w-0 w-full">
              <h1 className="text-base sm:text-lg font-bold text-slate-800 truncate">
                {userData?.name || "Loading..."}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 truncate">
                {userData?.email || ""}
              </p>
            </div>
          </div>

          <button
            onClick={handleSaveAll}
            className="flex items-center gap-2 bg-[#4FD1C5] hover:bg-[#43b0a6] text-white px-4 sm:px-5 py-2.5 rounded-xl font-medium text-sm sm:text-base transition-all shadow-sm cursor-pointer w-full md:w-auto justify-center"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="w-full border-b border-slate-200 overflow-x-auto no-scrollbar">
        <nav className="flex gap-2 min-w-full sm:min-w-0">
          {tabs.map((tab) => {
            const href = `/dashboard/settings/${tab.slug}`;
            const isActive = pathname === href;

            return (
              <Link
                key={tab.slug}
                href={href}
                className={`flex-1 sm:flex-none text-center py-3 px-4 sm:px-6 text-sm font-medium transition-all whitespace-nowrap border-b-2 ${
                  isActive
                    ? "border-[#4FD1C5] text-[#4FD1C5] bg-white font-semibold"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default SettingsTabs;