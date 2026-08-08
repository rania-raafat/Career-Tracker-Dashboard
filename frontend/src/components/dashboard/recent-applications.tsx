"use client";

import { useMemo } from "react";
import { Application } from "@/src/types/application";

interface Props {
  applications: Application[];
}

function getStatusStyle(status: string) {
  switch (status) {
    case "Applied":
      return "bg-blue-500/20 text-blue-400";

    case "Interview":
      return "bg-yellow-500/20 text-yellow-400";

    case "Accepted":
      return "bg-green-500/20 text-green-400";

    case "Rejected":
      return "bg-red-500/20 text-red-400";

    default:
      return "";
  }
}

export default function RecentApplications({ applications }: Props) {
  const recentApplications = useMemo(() => {
    return [...applications]
      .sort(
        (a, b) =>
          new Date(b.applicationDate).getTime() -
          new Date(a.applicationDate).getTime(),
      )
      .slice(0, 5);
  }, [applications]);

  return (
    <div
      className="
      rounded-3xl
      mt-8
      border
      border-zinc-800
      bg-zinc-900/40
      backdrop-blur-xl
      overflow-hidden
    "
    >
      {/* Header */}
      <div className="border-b border-zinc-800 p-6">
        <h2 className="text-xl font-semibold">Recent Applications</h2>

        <p className="mt-1 text-sm text-zinc-400">
          Your latest job applications
        </p>
      </div>

      {recentApplications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div
            className="
            mb-4
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            bg-zinc-800
          "
          >
            📄
          </div>

          <h3 className="text-lg font-medium">No Applications Yet</h3>

          <p className="mt-2 text-zinc-400">
            Start adding applications to track them here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                <th className="p-5 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Company
                </th>

                <th className="p-5 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Position
                </th>

                <th className="p-5 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Status
                </th>

                <th className="p-5 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Date
                </th>
              </tr>
            </thead>

            <tbody>
              {recentApplications.map((app) => (
                <tr
                  key={app.id}
                  className="
                  border-b
                  border-zinc-800/50
                  transition-all
                  duration-200
                  hover:bg-zinc-800/20
                "
                >
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-xl
                        bg-violet-500/10
                        text-sm
                        font-bold
                        text-violet-400
                      "
                      >
                        {app.company.charAt(0)}
                      </div>

                      <div>
                        <p className="font-medium">{app.company}</p>
                      </div>
                    </div>
                  </td>

                  <td className="p-5">
                    <span className="text-zinc-300">{app.position}</span>
                  </td>

                  <td className="p-5">
                    <span
                      className={`
                      inline-flex
                      items-center
                      rounded-full
                      px-3
                      py-1
                      text-xs
                      font-medium
                      ${getStatusStyle(app.status)}
                    `}
                    >
                      {app.status}
                    </span>
                  </td>

                  <td className="p-5 text-zinc-400">
                    {new Date(app.applicationDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
