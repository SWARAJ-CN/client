"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  BarChart2,
  CreditCard,
  Wrench,
  User,
  HelpCircle,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const pathname = usePathname();
  const route = useRouter(); 
  const mainNavItems = [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Tables", href: "/dashboard/tables", icon: BarChart2 },
    { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
    { name: "RTL", href: "/dashboard/rtl", icon: Wrench },
    
  ];

  const accountNavItems = [
    { name: "Profile", href: "/dashboard/profile", icon: User },
    { name: "settings", href: "/dashboard/settings", icon: Wrench },
    // { name: "Sign In", href: "/dashboard/signin", icon: FileText },
    // { name: "Sign Up", href: "/dashboard/signup", icon: Rocket },
  ];

  const HandleLogout = () => {
    localStorage.removeItem("token");
    route.push("/register");
  };

  return (
    <aside className="w-full h-full min-h-screen  border-slate-100 p-2 lg:p-4 flex flex-col  select-none">
      <div>
        <div className="flex items-center justify-center lg:justify-start gap-3 px-1 lg:px-3 py-4 mb-[27.5px]">
          <LayoutDashboard className="w-4 h-4 text-[#2D3748]" />
          <span className="font-extrabold text-[14px] tracking-wider text-[#2D3748] uppercase hidden lg:inline">
            Purity UI Dashboard
          </span>
        </div>

        <hr className="border-slate-200/60 mb-[22.5px] mx-2" />

        {/* Main Nav */}
        <nav className="space-y-1.5 mb-6">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href === "/dashboard" && pathname === "/");

            return (
              <Link
                key={item.name}
                href={item.href}
                title={item.name}
                className={`flex w-full items-center justify-center lg:justify-start gap-3.5 px-2 lg:px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-[#FFFFFF] text-slate-800 shadow-md shadow-slate-200/50"
                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-100/60"
                }`}
              >
                <div
                  className={`p-2 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                    isActive
                      ? "bg-[#4FD1C5] text-white shadow-sm"
                      : "bg-[#FFFFFF] text-[#4FD1C5] border border-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="hidden lg:inline">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-4 mb-3 hidden lg:block">
          <span className="text-[12px] font-extrabold text-slate-800 uppercase tracking-wider">
            Account Pages
          </span>
        </div>

        {/* Account Nav */}
        <nav className="space-y-1.5">
          {accountNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                title={item.name}
                className={`flex w-full items-center justify-center lg:justify-start gap-3.5 px-2 lg:px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-white text-slate-800 shadow-md shadow-slate-200/50"
                    : "text-slate-400 hover:text-slate-600 hover:bg-slate-100/60"
                }`}
              >
                <div
                  className={`p-2 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                    isActive
                      ? "bg-[#4FD1C5] text-white shadow-sm"
                      : "bg-white text-[#4FD1C5] border border-slate-100"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="hidden lg:inline">{item.name}</span>
              </Link>
            );
          })}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="flex hover:bg-red-50 w-full items-center  text-gray-400 justify-center lg:justify-start gap-3.5 px-2 lg:px-4 py-3 rounded-2xl text-xs font-bold transition-all cursor-pointer"
          >
            <div className="p-2 rounded-xl flex items-center justify-center transition-colors bg-white border border-slate-100 shrink-0">
              <LogOut className="w-4 h-4 text-red-500" />
            </div>
            <span className="hidden lg:inline">Log out</span>
          </button>
        </nav>
      </div>

      {/* Need Help Card */}
      <div className="relative w-[218px] h-[169.5px] bg-[#4FD1C5] rounded-2xl p-4 text-white overflow-hidden shadow-lg mt-8 hidden lg:block">
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div>
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-[#4FD1C5] mb-2 shadow-sm">
              <HelpCircle className="w-5 h-5" />
            </div>

            <h4 className="font-bold text-[14px] mb-0.5">Need help?</h4>
            <p className="text-[12px] text-teal-50 font-normal">
              Please check our docs
            </p>
          </div>

          <button
            type="button"
            className="w-full bg-white text-slate-800 font-extrabold text-[10px] tracking-wider uppercase py-2.5 rounded-xl shadow-sm hover:bg-teal-50 transition-all active:scale-[0.98]"
          >
            DOCUMENTATION
          </button>
        </div>

        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-2xl">
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[60px] h-[60px] rounded-full border border-white/20" />
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[100px] h-[100px] rounded-full border border-white/20" />
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[140px] h-[140px] rounded-full border border-white/20" />
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[180px] h-[180px] rounded-full border border-white/20" />
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[220px] h-[220px] rounded-full border border-white/20" />
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[260px] h-[260px] rounded-full border border-white/20" />
          <span className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[300px] h-[300px] rounded-full border border-white/20" />
        </div>
      </div>

      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl mx-4 transform transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-xl bg-red-50 text-red-500">
                <LogOut className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-800">
                Confirm Logout
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-6 font-medium">
              Are you sure you want to log out of your account?
            </p>
            <div className="flex items-center gap-3 justify-end">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={HandleLogout}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-500 hover:bg-red-600 transition-colors shadow-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;