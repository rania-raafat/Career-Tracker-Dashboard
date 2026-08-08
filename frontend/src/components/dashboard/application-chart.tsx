"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";
import { Application } from "@/src/types/application";
interface Props {
  applications: Application[];
}

export default function ApplicationChart({
  applications,
}: Props) {

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const data = months.map((month, index) => ({
    month,
    applications: applications.filter((app) => {
      const date = new Date(app.applicationDate);

      return date.getMonth() === index;
    }).length,
  }));

  return (
    <div
      className="
      mt-8
      rounded-3xl
      border
      border-zinc-800
      bg-zinc-900/40
      p-6
      "
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Applications Overview</h2>

        <p className="text-zinc-400 text-sm mt-1">
          Monthly application activity
        </p>
      </div>

      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="colorApplications"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />

                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis dataKey="month" stroke="#71717a" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="applications"
              stroke="#8b5cf6"
              fillOpacity={1}
              fill="url(#colorApplications)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
