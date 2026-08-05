"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const LoginForm = () => {

  const route = useRouter()
  
  const [rememberMe, setRememberMe] = useState<boolean>(true);

  return (
    <div className="w-full max-w-[353px] h-[445px]  mx-auto flex flex-col">
      
      <h1 className="text-[32px] font-extrabold text-[#4FD1C5] mb-[8.5px]">
        Welcome Back
      </h1>
      <p className="text-[14px] text-[#A0AEC0] font-medium mb-8">
        Enter your email and password to sign in
      </p>

      
      <form onSubmit={(e) => e.preventDefault()} className="space-y-[5.5px]">
        <div className="w-full h-[75px] ">
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Your email address"
            className="w-full px-4 h-[50px] text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
        </div>

        <div className="w-full h-[75px]">
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Your password"
            className="w-full px-4 h-[50px] text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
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
          <span className="text-xs font-bold text-slate-700">Remember me</span>
        </div>

        
        <button
          onClick={()=>route.push('/dashboard')}  // just for temp re-di
          type="submit"
          className="w-full bg-[#4FD1C5] hover:bg-[#3de8d7] cursor-pointer text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.98] mt-4"
        >
          SIGN IN
        </button>
      </form>

      
      <p className="text-[14px] text-slate-400 font-medium text-center mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/auth/register" className="text-[#4FD1C5] font-bold hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;