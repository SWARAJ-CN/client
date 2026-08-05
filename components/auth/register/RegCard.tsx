"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaFacebook, FaApple, FaGoogle } from "react-icons/fa";
import { useRouter } from "next/navigation";

const RegCard = () => {

  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const route = useRouter()

  return (
    <div className="w-full max-w-[452.5px] min-h-[713.5px] bg-white rounded-[15px] shadow-2xl p-8 border border-slate-100 flex flex-col items-center justify-between z-20">
      
     
      <div className="w-[255px] h-[167.5px] flex flex-col items-center justify-between">
       
        <h2 className="text-sm font-bold text-slate-800 tracking-tight">
          Register with
        </h2>

        
        <div className="flex items-center justify-between w-full">
         
          <button
            type="button"
            className="cursor-pointer w-[75px] h-[75px] rounded-[15px] border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <FaFacebook className="w-6 h-6 text-slate-800" />
          </button>
          
          
          <button
            type="button"
            className="cursor-pointer w-[75px] h-[75px] rounded-[15px] border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <FaApple className="w-6 h-6 text-slate-800" />
          </button>
          
         
          <button
            type="button"
            className="cursor-pointer w-[75px] h-[75px] rounded-[15px] border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <FaGoogle className="w-6 h-6 text-slate-800" />
          </button>
        </div>

        <span className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">
          or
        </span>
      </div>

    
      <form className="w-full space-y-[24px] " onSubmit={(e) => e.preventDefault()}>
        <div className="w-full h-[75px]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-1.5">
            Name
          </label>
          <input
            type="text"
            placeholder="Your full name"
            className="w-full h-[50px] px-5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
        </div>

        <div className="w-full h-[75px]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            placeholder="Your email address"
            className="w-full h-[50px] px-5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
        </div>

        <div className="w-full h-[75px]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-1.5">
            Password
          </label>
          <input
            type="password"
            placeholder="Your password"
            className="w-full h-[50px] px-5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
        </div>

       
        <div className="flex items-center gap-3 pt-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <div
              className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${
                rememberMe ? "bg-[#4FD1C5]" : "bg-slate-200"
              }`}
            >
              <div
                className={`absolute top-[2px] left-[2px] bg-white border border-slate-300 rounded-full h-4 w-4 transition-transform duration-200 ${
                  rememberMe ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </div>
          </label>
          <span className="text-xs font-medium text-slate-700">Remember me</span>
        </div>

      
        <button
          onClick={()=>route.push('/dashboard')}  // just for temp re-di
          type="submit"
          className="w-full h-[45px] bg-[#4FD1C5] cursor-pointer text-white font-bold text-[10px] tracking-wider uppercase  rounded-xl shadow-md transition-all active:scale-[0.98] mt-3"
        >
          SIGN UP
        </button>
      </form>

      
      <p className="text-xs text-slate-400 font-medium mt-4">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-[#31d0aa] font-bold hover:underline ml-1">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default RegCard;