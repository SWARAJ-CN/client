"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export const description = "An area chart with gradient fill";

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 314, mobile: 240 },
  { month: "July", desktop: 150, mobile: 40 },
  { month: "Aug", desktop: 214, mobile: 140 },
  { month: "Sep", desktop: 214, mobile: 140 },
  { month: "Oct", desktop: 214, mobile: 10 },
  { month: "Nov", desktop: 214, mobile: 140 },
  { month: "Dec", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#4FD1C58A",
  },
  mobile: {
    label: "Mobile",
    color: "#2D37485C",
  },
} satisfies ChartConfig;

export function Spline() {
  return (
    <div className="w-full h-[396px] flex flex-col overflow-hidden">
      <CardHeader className="p-4 pb-2 shrink-0">
        <CardTitle className="text-[18px] font-extrabold text-gray-700">
          Sales overview
        </CardTitle>
        <CardDescription>
          <span className="flex flex-row gap-1 text-xs">
            <span className="font-extrabold text-green-600">(+23)more</span>
            <span className="font-semibold text-gray-400">in 2021</span>
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 p-4 pt-0 min-h-0">
        <ChartContainer config={chartConfig} className="w-full h-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 8,
              left: 0,
              right: 12,
              bottom: 0,
            }}
          >
            <CartesianGrid
                vertical={false}
                stroke="#E2E8F0"
                strokeDasharray="4 4"
                opacity="70%"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
         
            <YAxis
              domain={[0, 500]}
              ticks={[0, 100, 200, 300, 400, 500]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#a0aec0", fontSize: 10, fontWeight: 700 }}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.9}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.9}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="mobile"
              type="natural"
              fill="url(#fillMobile)"
              fillOpacity={0.4}
              stroke="var(--color-mobile)"
              strokeWidth="3"
              stackId="a"
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="url(#fillDesktop)"
              fillOpacity={0.4}
              stroke="var(--color-desktop)"
              strokeWidth="3"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </div>
  );
}

export default Spline;