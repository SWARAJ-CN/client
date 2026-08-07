import { asset } from "@/assets/assets";
import { dashboardStats } from "@/assets/dashboard";
import { ordersData } from "@/assets/orders";
import BarChart from "@/app/dashboard/_charts/BarChart";
import Spline from "@/app/dashboard/_charts/Spline";
import Project from "@/app/dashboard/_tables/Project";
import { ArrowRight, Rocket } from "lucide-react";
import Image from "next/image";


const DashboardLayout = () => {
  return (
    <>
      {!dashboardStats && (
        <div className="p-6 space-y-6  min-h-screen">
          <div className="w-full h-20 skeleton">
            <div className="w-[382px] h-full skeleton"></div>
          </div>
          {/* Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 skeleton  rounded-2xl p-6  min-h-[220px] flex items-center justify-center">
              {/*  */}
            </div>
            <div className="lg:col-span-5 skeleton  rounded-2xl p-6 min-h-[220px] flex items-center justify-center">
              {/*  */}
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5  rounded-2xl p-6 skeleton min-h-[350px] flex items-center justify-center">
              {/*  */}
            </div>
            <div className="lg:col-span-7 skeleton rounded-2xl p-6  min-h-[350px] flex items-center justify-center">
              {/*  */}
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 skeleton rounded-2xl p-6  min-h-[400px] flex items-center justify-center">
              {/*  */}
            </div>

            <div className="lg:col-span-4 skeleton rounded-2xl p-6 min-h-[400px] flex items-center justify-center">
              {/*  */}
            </div>
          </div>
        </div>
      )}

      <div className="px-[31.5px] py-[29px] flex flex-col gap-[23.5px]  min-h-screen">
        <div className="w-full h-fit py-2 flex flex-row gap-[24px] flex-nowrap overflow-x-scroll [&::-webkit-scrollbar]:hidden">
          {dashboardStats?.map((item, idx) => (
            <div
              key={idx}
              className="w-[382px] shadow shrink-0 rounded-xl h-full p-[17.5px] flex flex-row justify-between items-center bg-[#FFFFFF]"
            >
              <span className="flex flex-col gap-1">
                <p className="text-gray-400 text-[12px] font-extrabold tracking-wider">
                  {item.title}
                </p>
                <span className="flex flex-row gap-1 items-center">
                  <span className="text-[18px] font-extrabold text-gray-700">
                    {item.value}
                  </span>
                  <span
                      className={`${
                        item.trend.toUpperCase() !== "UP"
                          ? "text-red-500"
                          : "text-[#48BB78]"
                      } text-[14px] font-extrabold`}
                    >
                    {item.trend.toUpperCase() == "UP" ? <span className="text-xs">+</span> :"-"}{" "}
                    {item.percentage}%
                  </span>
                </span>
              </span>
              <span className="w-[45px] h-[45px] rounded-xl bg-[#4FD1C5] flex items-center justify-center text-white">
                <item.icon />
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/*  */}
          <div className="lg:col-span-7 rounded-2xl shadow bg-[#FFFFFF] p-[17.5px] max-w-[992px] min-h-[290.5px] flex items-center overflow-hidden flex-col md:flex-row justify-between gap-6">
            <div className="flex flex-col justify-between w-full md:w-[330px] min-h-[256px] py-2">
              <div className="flex flex-col gap-1 items-start w-full">
                <p className="font-bold text-[12px] text-gray-400">
                  Buit by developers
                </p>
                <p className="font-extrabold text-gray-700 text-[18px]">
                  Purity UI Dashboard
                </p>
                <p className="text-gray-400 text-[14px] w-full">
                  From colors, cards, typography to complex elements, you will
                  find the full documentation.
                </p>
              </div>
              <span className="flex flex-row gap-2 items-center cursor-pointer font-bold group mt-4 md:mt-0">
                <span className="text-gray-700 text-[10px]">Read more</span>
                <ArrowRight
                  size={10}
                  className="group-hover:translate-x-1 transition-all duration-300"
                />
              </span>
            </div>
            <div className="w-full md:w-[360px] h-[200px] md:h-[256px] rounded-xl overflow-hidden shrink-0">
              <Image
                src={asset.dashHero}
                priority
                alt="hero"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          {/*  */}
          <div className="lg:col-span-5 bg-[#FFFFFF] shadow-md rounded-2xl p-[17.5px] max-h-[290.5px] lg:max-h-[290.5px] w-full min-w-0 sm:min-w-0 md:min-w-0 lg:min-w-[654px] overflow-hidden flex">
            <div className="relative w-full h-full min-h-[255.5px] lg:min-h-0 overflow-hidden rounded-2xl">
              <Image
                src={asset.usergroup}
                alt="image"
                priority
                className="h-full w-full object-cover"
              />
              <div className="w-full h-full bg-blue-500/10 absolute inset-0 flex flex-col items-start justify-between">
                <div className="flex flex-col gap-2 p-[20px] w-full md:w-[385px] md:h-[225.5px]">
                  <p className="text-[18px] text-[#FFFFFF] tracking-wider font-extrabold">
                    Work with the Rockets
                  </p>
                  <p className="text-[14px] text-[#FFFFFF]">
                    Wealth creation is an evolutionarily recent positive-sum
                    game. It is all about who take the opportunity first.
                  </p>
                </div>
                <span className="flex flex-row gap-2 px-[17.5px] mb-[17.5px] items-center cursor-pointer font-extrabold group mt-4 md:mt-0">
                  <span className="text-[#FFFFFF] text-[10px]">Read more</span>
                  <ArrowRight
                    size={10}
                    className="group-hover:translate-x-1 transition-all duration-300 text-[#FFFFFF]"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 overflow-hidden shadow-md rounded-2xl p-4 bg-[#FFFFFF] max-h-[445px]  sm:min-w-full md:max-w-[652px] flex flex-col">
            <div className="sm:min-w-full md:max-w-[620px] max-h-[222px]  overflow-hidden bg-linear-to-tr from-[#313860] to-[#151928] rounded-xl py-3 ">
              <BarChart />
            </div>
            <div className="w-[127.5px] h-[50.5px] flex flex-col gap-1 mt-[24px]">
              <span className="text-gray-700 text-[18px] font-extrabold">
                Active User
              </span>{" "}
              {/**test data */}
              <span className="flex flex-row gap-1 text-xs ">
                <span className="font-extrabold text-green-600">(+23)</span>
                <span className="font-semibold text-gray-400">
                  than last week
                </span>
              </span>
            </div>
            {/* test data */}
            <div className="w-full h-[65.5px]  mt-[36.5px] [&::-webkit-scrollbar]:hidden overflow-x-scroll flex flex-row gap-[55px] flex-nowrap">
              <div className="w-[101px] h-[65.5px]  shrink-0 flex flex-col justify-between">
                <span className="flex flex-row gap-[10px] items-center">
                  <span className="h-[25px] w-[25px] text-white bg-[#4FD1C5] rounded flex items-center justify-center">
                    <Rocket size={10} />
                  </span>
                  <p className="text-12 text-gray-400 text-[12px] font-extrabold">
                    User
                  </p>
                </span>
                <p className="text-gray-700 text-[18px] font-extrabold">
                  32,984
                </p>
                <span className="w-full h-1 rounded-xl bg-slate-300">
                  {" "}
                  <span className="h-full w-[50%] rounded-xl block bg-[#4FD1C5]"></span>{" "}
                </span>
              </div>
              <div className="w-[101px] h-[65.5px]  shrink-0 flex flex-col justify-between">
                <span className="flex flex-row gap-[10px] items-center">
                  <span className="h-[25px] w-[25px] text-white bg-[#4FD1C5] rounded flex items-center justify-center">
                    <Rocket size={10} />
                  </span>
                  <p className="text-12 text-gray-400 text-[12px] font-extrabold">
                    User
                  </p>
                </span>
                <p className="text-gray-700 text-[18px] font-extrabold">
                  32,984
                </p>
                <span className="w-full h-1 rounded-xl bg-slate-300">
                  {" "}
                  <span className="h-full w-[50%] rounded-xl block bg-[#4FD1C5]"></span>{" "}
                </span>
              </div>
              <div className="w-[101px] h-[65.5px]  shrink-0 flex flex-col justify-between">
                <span className="flex flex-row gap-[10px] items-center">
                  <span className="h-[25px] w-[25px] text-white bg-[#4FD1C5] rounded flex items-center justify-center">
                    <Rocket size={10} />
                  </span>
                  <p className="text-12 text-gray-400 text-[12px] font-extrabold">
                    User
                  </p>
                </span>
                <p className="text-gray-700 text-[18px] font-extrabold">
                  32,984
                </p>
                <span className="w-full h-1 rounded-xl bg-slate-300">
                  {" "}
                  <span className="h-full w-[50%] rounded-xl block bg-[#4FD1C5]"></span>{" "}
                </span>
                {/* end */}
              </div>
              <div className="w-[101px] h-[65.5px]  shrink-0 flex flex-col justify-between">
                <span className="flex flex-row gap-[10px] items-center">
                  <span className="h-[25px] w-[25px] text-white bg-[#4FD1C5] rounded flex items-center justify-center">
                    <Rocket size={10} />
                  </span>
                  <p className="text-12 text-gray-400 text-[12px] font-extrabold">
                    User
                  </p>
                </span>
                <p className="text-gray-700 text-[18px] font-extrabold">
                  32,984
                </p>
                <span className="w-full h-1 rounded-xl bg-slate-300">
                  {" "}
                  <span className="h-full w-[50%] rounded-xl block bg-[#4FD1C5]"></span>{" "}
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 bg-[#FFFFFF] shadow-md rounded-2xl p-4 overflow-hidden max-w-[924px] max-h-[445px] flex items-center justify-center">
            <Spline />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 shadow-md bg-[#FFFFFF] rounded-2xl p-6  max-w-[1057px] min-h-[519px] flex  ">
            <Project />
          </div>

          <div className="lg:col-span-4 shadow-md bg-[#FFFFFF] rounded-2xl p-6 max-w-[519px] sm:max-w-full md:min-h-[519px] flex items-center justify-center">
            <div className="w-full h-full flex flex-col justify-between">
              <div className="mb-[15px]">
                <h2 className="text-[18px] font-bold text-gray-700">
                  Orders overview
                </h2>
                <p className="text-sm font-normal text-gray-400 mt-1">
                  <span className="font-bold text-[#48BB78]">+30%</span> this
                  month
                </p>
              </div>

              <div className="flex flex-col">
                {ordersData.map((item, index) => {
                  const isLast = index === ordersData.length - 1;

                  return (
                    <div key={item.id} className="relative flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="relative rounded-full overflow-hidden z-10 flex h-6 w-6 items-center justify-center">
                          <Image
                            src={item.icon}
                            alt="order-icon"
                            width={16}
                            height={16}
                            className="object-cover"
                          />
                        </div>

                        {!isLast && (
                          <span className="w-[2px] grow bg-gray-200 my-1 min-h-[20px]" />
                        )}
                      </div>

                      <div className="pb-5">
                        <p className="text-[14px] font-extrabold text-[#2D3748] leading-none">
                          {item.title}
                        </p>
                        <p className="text-[12px] font-extrabold text-gray-400 mt-1.5 uppercase tracking-wide">
                          {item.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
