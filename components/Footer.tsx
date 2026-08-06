"use client"

import { usePathname } from "next/navigation"

const Footer = () => {

  const pathname = usePathname()

  const isInclude = pathname.includes('register') || pathname.includes('login')
  

  return (
   <footer className={`w-full py-[28px] ${isInclude ? "bg-white" : "bg-[#E2E8F0]"}`}>
  <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[#A0AEC0]">
    
   
    <p className="text-center md:text-left">
      &copy; {new Date().getFullYear()}, Made with ❤️ by{' '}
      <span className="font-bold text-[#4FD1C5] hover:underline">
        Creative Tim
      </span>{' '}
      &{' '}
      <span className="font-bold text-[#4FD1C5] hover:underline">
        Simmmple
      </span>{' '}
      for a better web
    </p>

    
    <ul className="flex flex-wrap items-center justify-center gap-6">
      <li>
        <p className="hover:text-slate-700 transition-colors">
          Creative Tim
        </p>
      </li>
      <li>
        <p className="hover:text-slate-700 transition-colors">
          Simmmple
        </p>
      </li>
      <li>
        <p className="hover:text-slate-700 transition-colors">
          Blog
        </p>
      </li>
      <li>
        <p className="hover:text-slate-700 transition-colors">
          License
        </p>
      </li>
    </ul>

  </div>
</footer>
   
  )
}

export default Footer