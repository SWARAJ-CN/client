"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutDashboard, User, UserPlus, KeyRound, Menu, X } from "lucide-react";

const RegHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full max-w-[939.5px] h-[100px] mx-auto flex items-center justify-between px-6 relative z-20">
  
      <Link href="/dashboard" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
        <div className="flex flex-row items-center">
          <LayoutDashboard className="w-4 h-4 text-white" />
        </div>
        <span className="font-extrabold text-[14px]">Purity UI Dashboard</span>
      </Link>

     
      <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-white">
        <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity text-[10px] font-extrabold">
          <LayoutDashboard className="w-3.5 h-3.5 opacity-80" />
          <span>DASHBOARD</span>
        </Link>
        <Link href="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity text-[10px] font-extrabold">
          <User className="w-3.5 h-3.5 opacity-80" />
          <span>PROFILE</span>
        </Link>
        <Link href="/auth/register" className="flex items-center gap-2 hover:opacity-80 transition-opacity text-[10px] font-extrabold">
          <UserPlus className="w-3.5 h-3.5 opacity-80" />
          <span>SIGN UP</span>
        </Link>
        <Link href="/auth/login" className="flex items-center gap-2 hover:opacity-80 transition-opacity text-[10px] font-extrabold">
          <KeyRound className="w-3.5 h-3.5 opacity-80" />
          <span>SIGN IN</span>
        </Link>
      </nav>

     
      <button className="hidden md:block bg-white text-slate-800 hover:bg-slate-50 tracking-wider text-[10px] font-extrabold w-[150px] h-[35px] cursor-pointer rounded-full shadow-md transition-all active:scale-95">
        Free Download
      </button>

  
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-white focus:outline-none"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      
      {isOpen && (
        <div className=" absolute top-[85px] left-6 right-6 bg-slate-900/95 backdrop-blur-md rounded-2xl border border-white/10 shadow-lg p-6 flex flex-col gap-4 md:hidden text-[10px] font-extrabold text-white ">
          <Link href="/dashboard" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:opacity-80 transition">
            <LayoutDashboard className="w-3.5 h-3.5 opacity-80" />
            <span>DASHBOARD</span>
          </Link>
          <Link href="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:opacity-80 transition">
            <User className="w-3.5 h-3.5 opacity-80" />
            <span>PROFILE</span>
          </Link>
          <Link href="/auth/register" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:opacity-80 transition">
            <UserPlus className="w-3.5 h-3.5 opacity-80" />
            <span>SIGN UP</span>
          </Link>
          <Link href="/auth/login" onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:opacity-80 transition">
            <KeyRound className="w-3.5 h-3.5 opacity-80" />
            <span>SIGN IN</span>
          </Link>
          
          <button className="bg-white text-slate-800 hover:bg-slate-50 tracking-wider text-[10px] font-extrabold w-full h-[35px] cursor-pointer rounded-full shadow-md transition-all active:scale-95 mt-2">
            Free Download
          </button>
        </div>
      )}

    </header>
  );
};

export default RegHeader;