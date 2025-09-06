"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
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
  };

  data.forEach(item => {
    chartConfig[item.name] = {
      label: item.name,
      color: item.fill,
    };
  });


  if (isMobile) {
    return (
      <ChartContainer config={chartConfig} className="h-[400px] w-full">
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
              width={120}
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
          <Legend content={() => null} />
          <Bar dataKey="value" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
