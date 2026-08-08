"use client";

import { useEffect, useState } from "react";

import StatsCards from "@/src/components/dashboard/stats-cards";
import ApplicationChart from "@/src/components/dashboard/application-chart";
import RecentApplications from "@/src/components/dashboard/recent-applications";

import { getApplications } from "@/src/lib/local-storage";
import { Application } from "@/src/types/application";

export default function DashboardPage() {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    const loadApplications = () => {
      setApplications(getApplications());
    };

    loadApplications();

    window.addEventListener(
      "applicationsUpdated",
      loadApplications,
    );

    return () => {
      window.removeEventListener(
        "applicationsUpdated",
        loadApplications,
      );
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="mt-2 text-zinc-400">
          Track applications and grow your career.
        </p>
      </div>

      {/* Stats */}
      <StatsCards
        applications={applications}
      />

      {/* Chart */}
      <ApplicationChart
        applications={applications}
      />

      {/* Recent Applications */}
      <RecentApplications
        applications={applications}
      />
    </div>
  );
}