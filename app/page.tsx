"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  
    const timer = setTimeout(() => {
      const token = localStorage.getItem("token");

      if (token) {
        router.replace("/dashboard");
      } else {
        router.replace("/auth/register");
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
       
        <div className="w-12 h-12 border-4 border-[#4FD1C5]/20 border-t-[#4FD1C5] rounded-full animate-spin mb-4" />
        
        <p className="text-sm font-semibold text-slate-600 tracking-wide animate-pulse">
          Loading, please wait...
        </p>
      </div>
    );
  }

  return null;
}