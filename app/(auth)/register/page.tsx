import { asset } from "@/assets/assets";
import Image from "next/image";
import RegHeader from "@/components/headers/RegHeader";
import Hero from "@/app/(auth)/register/_components/Hero";
import RegCard from "@/app/(auth)/register/_components/RegCard";

const Page = () => {
  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] p-[24px] flex flex-col items-center justify-start">
    
      <div className="relative w-full min-h-[520.5px] bg-[#4FD1C5] rounded-[24px] pt-6 pb-48 px-6 md:px-12 text-white shadow-lg overflow-hidden flex flex-col ">
        
        
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none  z-0 flex items-center justify-center"
          style={{ transform: "rotate(-163.69deg) " }}
        >
          <Image
            src={asset.wave}
            alt="Background Wave Layer 1"
            fill
            priority
            className="object-cover object-center brightness-0 invert scale-105"
          />
        </div>

        
        <div 
          className="absolute inset-0 w-full h-full pointer-events-none opacity-25 z-0 flex items-center justify-center"
          style={{ transform: "rotate(-163.69deg) " }}
        >
          <Image
            src={asset.wave}
            alt="Background Wave Layer 2"
            fill
            priority
            className="object-cover object-center brightness-0 invert"
          />
        </div>

        <div className=" relative z-9999 w-full">
          <RegHeader />
        </div>

       
        <div className="relative z-10 w-full">
          <Hero />
        </div>
      </div>

      {/* Floating Registration Card */}
      <div className="w-full max-w-[452px] -mt-40 z-20">
        <RegCard />
      </div>
    </div>
  );
};

export default Page;