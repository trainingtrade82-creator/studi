"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { useIsMobile } from "@/hooks/use-mobile";

interface SkillsChartProps {
  data: {
    name: string;
    value: number;
    fill: string;
  }[];
}

export default function SkillsChart({ data }: SkillsChartProps) {
  const isMobile = useIsMobile();
  const chartConfig = {
    value: {
      label: "Value",
    },
    ...data.reduce((acc, item) => {
      acc[item.name] = {
        label: item.name,
        color: item.fill,
      };
      return acc;
    }, {}),
  };

  if (isMobile) {
    return (
      <ChartContainer config={chartConfig} className="h-[200px] w-full">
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
              tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
              width={140}
              interval={0}
            />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              content={<ChartTooltipContent
                formatter={(value) => `${value}%`}
                indicator="dot"
                labelClassName="font-bold"
              />}
            />
            <Bar dataKey="value" radius={[5, 5, 5, 5]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </ChartContainer>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
        >
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
            interval={0}
          />
          <YAxis hide />
          <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent
              formatter={(value) => `${value}%`}
              indicator="dot"
              labelClassName="font-bold"
            />}
          />
          <Bar dataKey="value" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
