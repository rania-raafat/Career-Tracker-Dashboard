"use client";

import { useState } from "react";
import { X } from "lucide-react";

import { Application } from "@/src/types/application";

interface Props {
  application: Application | null;
  open: boolean;
  onClose: () => void;
  onSave: (application: Application) => void;
}

export default function EditApplicationModal({
  application,
  open,
  onClose,
  onSave,
}: Props) {
  const [formData, setFormData] = useState<Application | null>(application);

  if (!open || !application) {
    return null;
  }

  const data = formData || application;

  const handleSave = () => {
    onSave(data);
  };

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/70
        p-4
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-lg
          overflow-y-auto
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-900
          p-5
          shadow-2xl

          max-h-[90vh]

          sm:p-6
        "
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold sm:text-2xl">
            Edit Application
          </h2>

          <button
            onClick={onClose}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-zinc-800
              transition
              hover:bg-zinc-700
            "
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <input
            type="text"
            value={data.company}
            onChange={(e) =>
              setFormData({
                ...data,
                company: e.target.value,
              })
            }
            className="input"
            placeholder="Company"
          />

          <input
            type="text"
            value={data.position}
            onChange={(e) =>
              setFormData({
                ...data,
                position: e.target.value,
              })
            }
            className="input"
            placeholder="Position"
          />

          <input
            type="text"
            value={data.location}
            onChange={(e) =>
              setFormData({
                ...data,
                location: e.target.value,
              })
            }
            className="input"
            placeholder="Location"
          />

          <select
            value={data.status}
            onChange={(e) =>
              setFormData({
                ...data,
                status: e.target.value as Application["status"],
              })
            }
            className="input"
          >
            <option value="Applied">Applied</option>

            <option value="Interview">Interview</option>

            <option value="Accepted">Accepted</option>

            <option value="Rejected">Rejected</option>
          </select>

          <textarea
            rows={4}
            value={data.notes || ""}
            onChange={(e) =>
              setFormData({
                ...data,
                notes: e.target.value,
              })
            }
            className="input resize-none"
            placeholder="Notes"
          />
        </div>

        {/* Actions */}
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
            onClick={onClose}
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
            onClick={handleSave}
            className="
              w-full
              rounded-xl
              bg-violet-600
              px-5
              py-2.5
              font-medium
              transition
              hover:bg-violet-700

              sm:w-auto
            "
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
