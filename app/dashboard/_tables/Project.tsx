import { projects } from "@/assets/projects";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";


export function Project() {
  return (
    <Table className="h-full w-full">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px] text-gray-400 text-[10px]">
            COMPANIES
          </TableHead>
          <TableHead className="text-gray-400 text-[10px]">MEMBERS</TableHead>
          <TableHead className="text-gray-400 text-[10px]">BUDGET</TableHead>
          <TableHead className="text-right text-gray-400 text-[10px]">
            COMPLETION
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((item) => (
          <TableRow key={item.company}>
            <TableCell className="font-extrabold text-gray-700 ">
              <div className="flex flex-row gap-[17px]">
                <div className="w-[20px] h-[20px] rounded-full overflow-hidden">
                  <Image 
                  alt="icon"
                  
                  src={item.logo}
                  className="h-full w-full object-cover"
                  />
                </div>
                {item.company}
              </div>
            </TableCell>
            <TableCell>
              <div className="flex flex-row flex-wrap items-center gap-6 md:gap-12">
                <div className="flex -space-x-2 overflow-hidden ">
                  {item.members.map((member) => (
                    <div
                      key={member.id}
                      className="relative h-[20px] w-[20px] overflow-hidden rounded-full border-2 border-white"
                    >
                      <Image
                        src={member.avatar}
                        alt="Member avatar"
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </TableCell>
            <TableCell className="text-gray-700 font-extrabold">{item.budget === 0 ? "Not set" : `$ ${item.budget}`}</TableCell>
            <TableCell className="flex justify-end">
              <span className="flex flex-col text-[#4FD1C5] font-extrabold items-end w-full">
                {item.completion}%
                <span className="w-30 h-1 rounded-xl bg-slate-300 overflow-hidden">
                  <span
                    className="h-full rounded-xl block bg-[#4FD1C5]"
                    style={{ width: `${item.completion}%` }}
                  />
                </span>
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default Project;