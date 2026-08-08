"use client";

import { useMemo, useState } from "react";
import { Search, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Application } from "@/src/types/application";
import EditApplicationModal from "@/src/components/ui/EditApplicationModal";

import {
  getApplications,
  deleteApplication,
  updateApplication,
} from "@/src/lib/local-storage";

export default function ApplicationsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedApplication, setSelectedApplication] =
    useState<Application | null>(null);

  const [applications, setApplications] = useState<Application[]>(() =>
    getApplications(),
  );

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [applicationToDelete, setApplicationToDelete] = useState<string | null>(
    null,
  );
  const handleDelete = (id: string) => {
    setApplicationToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleEdit = (application: Application) => {
    setSelectedApplication(application);
    setIsModalOpen(true);
  };

  const handleSaveEdit = (updatedApplication: Application) => {
    updateApplication(updatedApplication);

    setApplications((prev) =>
      prev.map((app) =>
        app.id === updatedApplication.id ? updatedApplication : app,
      ),
    );

    setSelectedApplication(null);
    setIsModalOpen(false);

    toast.success("Application Updated", {
      description: "Changes saved successfully.",
      duration: 4000,
      action: {
        label: "Dismiss",
        onClick: () => {},
      },
    });
  };

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.position.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = status === "All" || app.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, status]);

  const confirmDelete = () => {
    if (!applicationToDelete) return;

    deleteApplication(applicationToDelete);

    setApplications((prev) =>
      prev.filter((app) => app.id !== applicationToDelete),
    );

    setApplicationToDelete(null);
    setIsDeleteModalOpen(false);

    toast.success("Application Deleted", {
      description: "Application removed successfully.",
      duration: 4000,
      action: {
        label: "Dismiss",
        onClick: () => {},
      },
    });
  };
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Applications</h1>

        <p className="mt-2 text-zinc-400">
          Manage and track your applications.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
          />

          <input
            type="text"
            placeholder="Search by company or position..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input w-full !pl-12"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input !w-auto min-w-[220px]"
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Empty State */}
      {filteredApplications.length === 0 ? (
        <div
          className="
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900/40
          p-10
          text-center
        "
        >
          <h3 className="text-xl font-semibold">No Applications Found</h3>

          <p className="mt-2 text-zinc-400">
            Try adjusting your filters or add a new application.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredApplications.map((app) => (
            <div
              key={app.id}
              className="
              w-full
              overflow-hidden
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900/40
              p-5
              transition-all
              hover:border-violet-500/30
              "
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Left */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xl font-semibold">
                    {app.company}
                  </h3>

                  <p className="mt-1 text-zinc-400">{app.position}</p>

                  <p className="mt-2 text-sm text-zinc-500">{app.location}</p>
                </div>

                {/* Right */}
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={app.status} />

                  <span className="text-sm text-zinc-400">
                    {app.applicationDate}
                  </span>

                  <button
                    onClick={() => handleEdit(app)}
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-xl
                      bg-violet-500/10
                      text-violet-400
                      transition
                      hover:bg-violet-500/20
                    "
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    onClick={() => handleDelete(app.id)}
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-xl
                      bg-red-500/10
                      text-red-400
                      transition
                      hover:bg-red-500/20
                    "
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              {app.notes && (
                <div className="mt-4 border-t border-zinc-800 pt-4">
                  <p className="break-words text-sm text-zinc-400">
                    {app.notes}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <EditApplicationModal
        key={selectedApplication?.id}
        open={isModalOpen}
        application={selectedApplication}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedApplication(null);
        }}
        onSave={handleSaveEdit}
      />
      {isDeleteModalOpen && (
        <div
          className="
      fixed
      inset-0
      z-50

      flex
      items-center
      justify-center

      bg-black/60
      backdrop-blur-sm

      p-4
    "
        >
          <div
            className="
        w-full
        max-w-md

        rounded-3xl
        border
        border-zinc-800

        bg-zinc-900

        p-6
        shadow-2xl
      "
          >
            <div
              className="
          flex
          h-14
          w-14
          items-center
          justify-center

          rounded-2xl

          bg-red-500/10
          text-red-400
        "
            >
              <Trash2 size={24} />
            </div>

            <h2 className="mt-4 text-2xl font-bold">Delete Application</h2>

            <p className="mt-2 text-zinc-400">
              Are you sure you want to delete this application? This action
              cannot be undone.
            </p>

            <div
              className="
          mt-6

          flex
          flex-col-reverse
          gap-3

          sm:flex-row
          sm:justify-end
        "
            >
              <button
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setApplicationToDelete(null);
                }}
                className="
            w-full

            rounded-xl
            border
            border-zinc-700

            px-5
            py-2.5

            transition
            hover:bg-zinc-800

            sm:w-auto
          "
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                className="
            w-full

            rounded-xl

            bg-red-600
            px-5
            py-2.5

            font-medium

            transition
            hover:bg-red-700

            sm:w-auto
          "
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    Applied: "bg-blue-500/20 text-blue-400",
    Interview: "bg-yellow-500/20 text-yellow-400",
    Accepted: "bg-green-500/20 text-green-400",
    Rejected: "bg-red-500/20 text-red-400",
  };

  return (
    <span
      className={`
        rounded-full
        px-3
        py-1
        text-sm
        font-medium
        ${styles[status as keyof typeof styles]}
      `}
    >
      {status}
    </span>
  );
}
