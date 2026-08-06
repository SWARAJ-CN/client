"use client";

import { TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  YAxis,
  XAxis,
} from "recharts";

import {
  Card,
  CardContent,
  //   CardFooter,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description: string = "A bar chart";

export interface ChartDataItem {
  Users: number;
}

const chartData: ChartDataItem[] = [
  { Users: 405 },
  { Users: 237 },
  { Users: 73 },
  { Users: 309 },
  { Users: 214 },
  { Users: 500 },
  { Users: 100 },
  { Users: 310 },
  { Users: 150 },
];

const chartConfig = {
  desktop: {
    label: "Users",
    color: "#ffffff",
  },
} satisfies ChartConfig;

export function BarChart() {
  return (
    <div className="bg-transparent border-none shadow-none py-5">
      <CardContent className="p-0">
        <ChartContainer config={chartConfig} className="h-40 w-full">
          <RechartsBarChart accessibilityLayer data={chartData} barSize={8}>
            {/* <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.1)" /> */}

            <YAxis
              domain={[0, 500]}
              ticks={[0, 100, 200, 300, 400, 500]}
              interval={0}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#FFFfFF", fontSize: 10, fontWeight: 700 }}
            />
            <XAxis hide axisLine={false} tickLine={false} tick={false} />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />

            <Bar dataKey="Users" fill="#ffffff" radius={[4, 4, 4, 4]} />
          </RechartsBarChart>
        </ChartContainer>
      </CardContent>

      {/* <CardFooter className="flex-col items-start gap-2 text-sm px-0 pt-4">
        <div className="flex gap-2 leading-none font-medium text-white">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-gray-400">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter> */}
    </div>
  );
}

export default BarChart;
