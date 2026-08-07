"use client"
import { asset } from "@/assets/assets";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EllipsisVertical } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
export interface Member {
  id: number;
  name: string;
  avatar: string | null;
}

export interface Project {
  id: number;
  logo: string | null;
  company: string;
  members: Member[];
  budget: number;
  completion: number;
}

export function ProjectTable() {
  const [projectTable, setProjectTable] = useState<Project[]>([]);
   

  useEffect(() => {
    const fetchProjects = async () => {
    try {
      const data = await fetch("/api/project").then((res) => res.json());
      setProjectTable(data);
      // console.log(data);
    } catch {
      toast.error("Unstable internet!!");
    }
  };
  fetchProjects()
  }, []);
  return (
    <Table className="h-[155px] w-full ">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[620px] text-[10px] text-gray-400">
            COMPANIES
          </TableHead>
          <TableHead className="text-[10px] text-gray-400">BUDGET</TableHead>
          <TableHead className="text-[10px] text-gray-400">STATUS</TableHead>
          <TableHead className="text-right text-[10px] text-gray-400">
            COMPLETION
          </TableHead>
          <TableHead className=""></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projectTable.slice(0,5).map((item) => (
          <TableRow key={item.company}>
            <TableCell className="font-extrabold text-gray-700">
              <div className="flex items-center gap-4">
                <div className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full">
                  <Image
                    alt={`logo`}
                    src={asset.dummy}
                    width={20}
                    height={20}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span>{item.company}</span>
              </div>
            </TableCell>

            <TableCell className="font-extrabold text-gray-700">
              {item.budget === 0 ? "Not set" : `$ ${item.budget}`}
            </TableCell>

            <TableCell className="font-bold text-gray-700">
              {item.completion === 100
                ? "Done"
                : item.completion >= 15
                ? "Working"
                : "Canceled"}
            </TableCell>

            <TableCell>
              <div className="flex flex-col items-end w-full text-[#4FD1C5] font-extrabold">
                <span className="text-start ">{item.completion}%</span>
                <span className="w-24 h-1 rounded-xl bg-slate-200 overflow-hidden mt-1">
                  <span
                    className="h-full rounded-xl block bg-[#4FD1C5]"
                    style={{ width: `${item.completion}%` }}
                  />
                </span>
              </div>
            </TableCell>

            <TableCell className="text-right">
              <button className="text-gray-400 hover:text-gray-600 transition-colors p-1">
                <EllipsisVertical className="h-4 w-4 cursor-pointer" />
              </button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default ProjectTable;