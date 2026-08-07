"use client";
import { asset } from "@/assets/assets";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export interface Author {
  id: number;
  name: string;
  email: string;
  position: string;
  department: string;
  status: boolean;
  employed: string;
  image: string | null;
}

export function AuthorsTable() {

  const [authorsTable, setAuthorsTable] = useState<Author[]>([]);

  useEffect(() => {
      const fetchAuthorsTable = async () => {
    try {
      const data = await fetch("/api/authors").then((res) => res.json());
      setAuthorsTable(data);
      // console.log(data);
    } catch {
      toast.error("Unstable internet!!");
      // console.log(error);
    }
  };
  fetchAuthorsTable()
  }, []);

  return (
    <Table className="h-full w-full">
      <TableHeader>
        <TableRow>
          <TableHead className="w-[620px] text-[10px] text-gray-400">
            AUTHOR
          </TableHead>
          <TableHead className="text-[10px] text-gray-400">FUNCTION</TableHead>
          <TableHead className="text-[10px] text-gray-400">STATUS</TableHead>
          <TableHead className="text-[10px] text-gray-400">EMPLOYED</TableHead>
          <TableHead className="w-[50px]"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {authorsTable.map((item) => (
          <TableRow key={item.name}>
            <TableCell className="font-extrabold text-gray-700">
              <div className="flex items-center gap-[17px]">
                <div className="relative h-[40px] w-[40px] shrink-0 overflow-hidden rounded-full">
                  <Image
                    alt={item.name}
                    src={asset.dummy}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="flex flex-col">
                  <span className="text-gray-700 font-extrabold text-[14px]">
                    {item.name}
                  </span>
                  <span className="text-[14px] font-bold text-gray-400">
                    {item.email}
                  </span>
                </span>
              </div>
            </TableCell>

            <TableCell>
              <span className="flex flex-col">
                <span className="text-gray-700 text-[14px] font-extrabold">
                  {item.department}
                </span>
                <span className="text-[14px] text-gray-500 font-bold">
                  {item.position}
                </span>
              </span>
            </TableCell>

            <TableCell className="font-extrabold text-gray-700">
              <span
                className={`px-2 py-1 text-[14px] text-[#FFFFFF] rounded ${
                  item.status ? "bg-[#48BB78]" : "bg-[#CBD5E0]"
                }`}
              >
                {item.status ? "online" : "offline"}
              </span>
            </TableCell>

            <TableCell className="font-extrabold text-gray-700 text-[14px]">
              {item.employed}
            </TableCell>

            <TableCell className="text-right">
              <button className="text-xs cursor-pointer font-extrabold text-gray-400 hover:text-gray-600 transition-colors">
                Edit
              </button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default AuthorsTable;
