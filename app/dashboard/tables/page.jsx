import { authors } from "@/assets/authors";
import AuthorsTable from "@/components/Dashboard/Tables/AuthorsTable";
import ProjectTable from  "@/components/Dashboard/Tables/ProjectTable";
import { CircleCheck } from 'lucide-react';
const page = () => {

  return (
   <>
   {/* skel loading */}
   { !authors  &&
   <div className="p-6 space-y-6  min-h-screen">
      <div className=" skeleton w-full   rounded-2xl p-6  min-h-[380px] flex items-center justify-center"></div>
      <div className="w-full  skeleton  rounded-2xl p-6  min-h-[380px] flex items-center justify-center"></div>
    </div>
    }
    <div className="p-6 space-y-6  min-h-screen">
      <div className=" shadow-md bg-[#FFFFFF] w-full   rounded-2xl p-6  min-h-[488.5px] flex ">
        <div className="h-full w-full flex flex-col">
          <p className="text-[18px] font-extrabold text-gray-700 tracking-wider">Authors Table</p>
          <AuthorsTable/>
        </div>
      </div>
      <div className="w-full  shadow-md bg-[#FFFFFF] rounded-2xl p-6  min-h-[453.5px] max-w-[1600px] flex ">
        <div className="max-h-full w-full flex flex-col gap-1">
          <p className="text-[18px] font-extrabold text-gray-700 tracking-wider">Projects</p>
          <span className="flex flex-row gap-2 items-center text-[14px] text-gray-400 font-bold">
            <CircleCheck size={15} color="green"/>
             30 done this month
          </span>
          <ProjectTable/>
        </div>
      </div>
    </div>
   </>
  )
}

export default page