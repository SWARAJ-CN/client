"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, User, UserPlus, KeyRound, Menu, X } from "lucide-react";

const LoginHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[939.5px] bg-white/70 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm px-8 py-4 flex items-center justify-between z-30">
      
      <Link href="/dashboard" className="flex items-center gap-2 text-[14px] font-extrabold uppercase tracking-wider text-slate-800">
        <LayoutDashboard className="w-4 h-4 text-slate-800" />
        <span>Purity UI Dashboard</span>
      </Link>

      
      <nav className="hidden md:flex items-center gap-8 text-[10px] font-extrabold text-[#2D3748]">
        <Link href="/dashboard" className="flex items-center gap-2 hover:text-slate-900 transition">
          <LayoutDashboard className="w-3.5 h-3.5" /> DASHBOARD
        </Link>
        <Link href="/profile" className="flex items-center gap-2 hover:text-slate-900 transition">
          <User className="w-3.5 h-3.5" /> PROFILE
        </Link>
        <Link href="/auth/register" className="flex items-center gap-2 hover:text-slate-900 transition">
          <UserPlus className="w-3.5 h-3.5" /> SIGN UP
        </Link>
        <Link href="/auth/login" className="flex items-center gap-2 hover:text-slate-900 transition">
          <KeyRound className="w-3.5 h-3.5" /> SIGN IN
        </Link>
      </nav>

    
      <button className="hidden md:block cursor-pointer bg-linear-to-r from-[#313860] to-[#151928] hover:bg-linear-to-l from-[#313860] to-[#151928] text-white font-semibold text-[10px] h-[35px] w-[150px] rounded-full shadow-md transition-all active:scale-95">
        Free Download
      </button>

     
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-slate-800 focus:outline-none"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

    
      {isOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-white/95 backdrop-blur-md rounded-2xl border border-white/40 shadow-lg p-6 flex flex-col gap-4 md:hidden text-[10px] font-extrabold text-[#2D3748] z-40">
          <Link href="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-slate-900 transition">
            <LayoutDashboard className="w-3.5 h-3.5" /> DASHBOARD
          </Link>
          <Link href="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-slate-900 transition">
            <User className="w-3.5 h-3.5" /> PROFILE
          </Link>
          <Link href="/auth/register" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-slate-900 transition">
            <UserPlus className="w-3.5 h-3.5" /> SIGN UP
          </Link>
          <Link href="/auth/login" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-slate-900 transition">
            <KeyRound className="w-3.5 h-3.5" /> SIGN IN
          </Link>
          
          <button className="cursor-pointer bg-linear-to-r from-[#313860] to-[#151928] hover:bg-linear-to-l from-[#313860] to-[#151928] text-white font-semibold text-[10px] h-[35px] w-full rounded-full shadow-md transition-all active:scale-95 mt-2">
            Free Download
          </button>
        </div>
      )}

    </header>
  );
};

export default LoginHeader;