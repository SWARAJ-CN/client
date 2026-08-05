import { usePathname } from "next/navigation";

const DashboardHeader = () => {
  const pathname = usePathname();

  return (
    <>
      <div className="h-13 w-full px-[47.5px] mt-[22.5px]  flex flex-row items-center bg-[#E2E8F0]">
        <div className="flex flex-col gap-[5.5px]">
          <span className="flex flex-row gap-1 text-[12px] font-semibold">
            <span className="text-slate-400">pages</span>
            <span className="text-black">
              {pathname
                .split("/")
                .map((part) =>
                  part ? part.charAt(0).toUpperCase() + part.slice(1) : "",
                )
                .join("/")}
            </span>
          </span>
          <span className="text-[14px] font-extrabold text-gray-700">
            {pathname === "/dashboard"
              ? "Dashboard"
              : pathname.replace("/dashboard/", "").charAt(0).toUpperCase() +
                pathname.replace("/dashboard/", "").slice(1)}
          </span>
        </div>
      </div>
    </>
  );
};

export default DashboardHeader;
