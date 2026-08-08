"use client";

import { Briefcase, MessageSquare, CheckCircle, XCircle } from "lucide-react";
import { Application } from "@/src/types/application";
interface Props {
  applications: Application[];
}

export default function StatsCards({
  applications,
}: Props) {

  const stats = [
    {
      title: "Applications",
      value: applications.length,
      icon: Briefcase,
    },
    {
      title: "Interviews",
      value: applications.filter((app) => app.status === "Interview").length,
      icon: MessageSquare,
    },
    {
      title: "Accepted",
      value: applications.filter((app) => app.status === "Accepted").length,
      icon: CheckCircle,
    },
    {
      title: "Rejected",
      value: applications.filter((app) => app.status === "Rejected").length,
      icon: XCircle,
    },
  ];

  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900/40
              backdrop-blur-xl
              p-6
              hover:border-violet-500/40
              transition-all
              duration-300
            "
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">{item.title}</p>

                <h3 className="text-3xl font-bold mt-3">{item.value}</h3>
              </div>

              <div
                className="
                  h-12
                  w-12
                  rounded-2xl
                  bg-violet-600/20
                  flex
                  items-center
                  justify-center
                "
              >
                <Icon size={22} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
