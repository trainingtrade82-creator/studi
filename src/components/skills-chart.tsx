"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

interface SkillsChartProps {
  data: {
    name: string;
    value: number;
    fill: string;
  }[];
}

export default function SkillsChart({ data }: SkillsChartProps) {
  return (
    <ChartContainer config={{}} className="h-[250px] w-full">
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
        >
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "hsl(var(--foreground))", fontSize: 14 }}
            width={180}
          />
           <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent
              formatter={(value) => `${value}%`}
              indicator="dot"
              labelClassName="font-bold"
            />}
          />
          <Bar dataKey="value" radius={[5, 5, 5, 5]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
