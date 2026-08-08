"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { ApplicationStatus } from "@/src/types/application";

import {
  applicationSchema,
  ApplicationFormData,
} from "@/src/lib/application.schema";

import { saveApplication } from "@/src/lib/local-storage";

export default function AddApplicationPage() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),

    mode: "onChange",
    reValidateMode: "onChange",

    defaultValues: {
      status: "",
      notes: "",
    } as ApplicationFormData,
  });

  const company = watch("company") ?? "";
  const position = watch("position") ?? "";
  const location = watch("location") ?? "";
  const applicationDate = watch("applicationDate") ?? "";
  const notes = watch("notes") ?? "";

  const getInputState = (error: unknown, value?: string) => {
    if (error) return "input-error";

    if (value?.trim()) {
      return "input-success";
    }

    return "";
  };

  const onSubmit = async (data: ApplicationFormData) => {
    saveApplication({
      id: uuidv4(),
      company: data.company,
      position: data.position,
      location: data.location,
      applicationDate: data.applicationDate,
      notes: data.notes,

      status: data.status as ApplicationStatus,
    });

    reset({
      company: "",
      position: "",
      location: "",
      status: "",
      applicationDate: "",
      notes: "",
    });

    toast.success("Application Added Successfully", {
      description: "The application has been saved and is now being tracked.",
      duration: 4000,

      action: {
        label: "Dismiss",
        onClick: () => {},
      },
    });
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Add Application</h1>

        <p className="mt-2 text-zinc-400">
          Keep track of your job applications and interviews.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900/40
        p-6
        md:p-8
        space-y-6
        "
      >
        {/* Company */}
        <div>
          <label className="mb-2 block text-sm font-medium">Company *</label>

          <input
            {...register("company")}
            placeholder="Google"
            className={`input ${getInputState(errors.company, company)}`}
          />

          {errors.company && (
            <p className="mt-2 text-sm text-red-400">
              {errors.company.message}
            </p>
          )}
        </div>

        {/* Position */}
        <div>
          <label className="mb-2 block text-sm font-medium">Position *</label>

          <input
            {...register("position")}
            placeholder="Frontend Developer Intern"
            className={`input ${getInputState(errors.position, position)}`}
          />

          {errors.position && (
            <p className="mt-2 text-sm text-red-400">
              {errors.position.message}
            </p>
          )}
        </div>

        {/* Location */}
        <div>
          <label className="mb-2 block text-sm font-medium">Location *</label>

          <input
            {...register("location")}
            placeholder="Cairo, Egypt"
            className={`input ${getInputState(errors.location, location)}`}
          />

          {errors.location && (
            <p className="mt-2 text-sm text-red-400">
              {errors.location.message}
            </p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="mb-2 block text-sm font-medium">Status *</label>

          <select
            {...register("status")}
            className={`input ${getInputState(errors.status, watch("status"))}`}
          >
            <option value="" disabled>
              Select application status
            </option>

            <option value="Applied">Applied</option>

            <option value="Interview">Interview</option>

            <option value="Accepted">Accepted</option>

            <option value="Rejected">Rejected</option>
          </select>

          {errors.status && (
            <p className="mt-2 text-sm text-red-400">{errors.status.message}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Application Date *
          </label>

          <input
            type="date"
            max={new Date().toISOString().split("T")[0]}
            {...register("applicationDate")}
            className={`input ${getInputState(
              errors.applicationDate,
              applicationDate,
            )}`}
          />

          {errors.applicationDate && (
            <p className="mt-2 text-sm text-red-400">
              {errors.applicationDate.message}
            </p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="mb-2 block text-sm font-medium">Notes</label>

          <textarea
            rows={5}
            {...register("notes")}
            placeholder="Interview details, recruiter information, follow-up notes..."
            className={`input resize-none ${getInputState(
              errors.notes,
              notes,
            )}`}
          />

          <div className="mt-2 flex justify-between">
            {errors.notes ? (
              <p className="text-sm text-red-400">{errors.notes.message}</p>
            ) : (
              <span />
            )}

            <span
              className={`text-xs ${
                (notes?.length || 0) > 450 ? "text-yellow-400" : "text-zinc-500"
              }`}
            >
              {notes?.length || 0}/500
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="
          rounded-xl
          bg-violet-600
          px-6
          py-3
          font-medium
          transition-all
          hover:bg-violet-700
          hover:scale-[1.02]
          disabled:opacity-50
          disabled:cursor-not-allowed
          disabled:hover:scale-100
          "
        >
          {isSubmitting ? "Saving..." : "Add Application"}
        </button>
      </form>
    </div>
  );
}
