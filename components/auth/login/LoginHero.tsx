import Image from "next/image";
import { asset } from "@/assets/assets";
import LoginHeader from "@/components/headers/LoginHeader";

const LoginHero = () => {
  return (
    <div className="relative w-full h-full bg-[#4FD1C5] rounded-bl-[25px] rounded-tl-none rounded-tr-none rounded-br-none overflow-hidden flex items-center justify-center shadow-lg">
      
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

      
      <div className="relative z-10 flex items-center gap-4 text-white">
        
        <Image
            src={asset.logo}
            alt="logo"
            width={358}
            height={92}
            className="w-[357.5px] h-[91.82px]"
        />
        
      </div>
    </div>
  );
};

export default LoginHero;