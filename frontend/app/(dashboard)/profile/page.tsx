"use client";

import { useState } from "react";
import { toast } from "sonner";

import {
  getProfile,
  saveProfile,
  getApplications,
} from "@/src/lib/local-storage";

export default function ProfilePage() {
  const [profile, setProfile] = useState(() => getProfile());

  const applications = getApplications();

  const totalApplications = applications.length;

  const acceptedApplications = applications.filter(
    (app) => app.status === "Accepted",
  ).length;

  const acceptanceRate =
    totalApplications > 0
      ? Math.round((acceptedApplications / totalApplications) * 100)
      : 0;

  // Profile Completion
  const totalFields = 10;

  const completedFields = [
    profile.name,
    profile.jobTitle,
    profile.email,
    profile.university,
    profile.major,
    profile.graduationYear,
    profile.linkedin,
    profile.github,
    profile.portfolio,
    profile.bio,
  ].filter((field) => field && field.trim() !== "").length;

  const completionPercentage = Math.round(
    (completedFields / totalFields) * 100,
  );

  const handleSave = () => {
    saveProfile(profile);
    toast.success("Profile Updated", {
      description: "Your profile has been saved successfully.",
      duration: 4000,

      action: {
        label: "Dismiss",
        onClick: () => {},
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>

        <p className="mt-2 text-zinc-400">Manage your personal information.</p>
      </div>

      {/* Hero Card */}
      <div
        className="
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900/40
          backdrop-blur-xl
          p-6
        "
      >
        <div
          className="
            flex
            flex-col
            items-center
            gap-6
            md:flex-row
          "
        >
          {/* Avatar */}
          <div
            className="
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-full
              bg-violet-600
              text-4xl
              font-bold
            "
          >
            {profile.name ? profile.name.charAt(0).toUpperCase() : "R"}
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold">
              {profile.name || "Your Name"}
            </h2>

            <p className="mt-1 font-medium text-violet-400">
              {profile.jobTitle || "Frontend Developer"}
            </p>

            <p className="mt-2 text-zinc-400">{profile.major || "Major"}</p>

            <p className="text-zinc-500">
              {profile.university || "University"}
            </p>

            <div
              className="
                mt-5
                flex
                flex-wrap
                justify-center
                gap-4
                md:justify-start
              "
            >
              <div
                className="
                  rounded-2xl
                  border
                  border-zinc-800
                  px-4
                  py-3
                "
              >
                <p className="text-sm text-zinc-500">Applications</p>

                <h3 className="text-xl font-bold">{totalApplications}</h3>
              </div>

              <div
                className="
                  rounded-2xl
                  border
                  border-zinc-800
                  px-4
                  py-3
                "
              >
                <p className="text-sm text-zinc-500">Accepted</p>

                <h3 className="text-xl font-bold text-green-400">
                  {acceptedApplications}
                </h3>
              </div>

              <div
                className="
                  rounded-2xl
                  border
                  border-zinc-800
                  px-4
                  py-3
                "
              >
                <p className="text-sm text-zinc-500">Success Rate</p>

                <h3 className="text-xl font-bold text-violet-400">
                  {acceptanceRate}%
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Completion */}

      <div
        className="
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900/40
          backdrop-blur-xl
          p-6
        "
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Profile Completion</h3>

            <p className="mt-1 text-sm text-zinc-400">
              Complete your profile to improve your experience.
            </p>
          </div>

          <span className="text-2xl font-bold text-violet-400">
            {completionPercentage}%
          </span>
        </div>

        <div
          className="
            mt-4
            h-3
            w-full
            overflow-hidden
            rounded-full
            bg-zinc-800
          "
        >
          <div
            className="
              h-full
              rounded-full
              bg-violet-600
              transition-all
              duration-500
            "
            style={{
              width: `${completionPercentage}%`,
            }}
          />
        </div>

        <p className="mt-3 text-sm text-zinc-500">
          {completedFields} of {totalFields} fields completed
        </p>
      </div>

      {/* Form */}
      <div
        className="
          rounded-3xl
          border
          border-zinc-800
          bg-zinc-900/40
          backdrop-blur-xl
          p-6
        "
      >
        <div className="grid gap-5 md:grid-cols-2">
          <input
            placeholder="Full Name"
            value={profile.name}
            onChange={(e) =>
              setProfile({
                ...profile,
                name: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="Job Title"
            value={profile.jobTitle}
            onChange={(e) =>
              setProfile({
                ...profile,
                jobTitle: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="Email"
            value={profile.email}
            onChange={(e) =>
              setProfile({
                ...profile,
                email: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="University"
            value={profile.university}
            onChange={(e) =>
              setProfile({
                ...profile,
                university: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="Major"
            value={profile.major}
            onChange={(e) =>
              setProfile({
                ...profile,
                major: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="Graduation Year"
            value={profile.graduationYear}
            onChange={(e) =>
              setProfile({
                ...profile,
                graduationYear: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="LinkedIn URL"
            value={profile.linkedin}
            onChange={(e) =>
              setProfile({
                ...profile,
                linkedin: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="GitHub URL"
            value={profile.github}
            onChange={(e) =>
              setProfile({
                ...profile,
                github: e.target.value,
              })
            }
            className="input"
          />

          <input
            placeholder="Portfolio URL"
            value={profile.portfolio}
            onChange={(e) =>
              setProfile({
                ...profile,
                portfolio: e.target.value,
              })
            }
            className="input"
          />
        </div>

        <textarea
          rows={5}
          placeholder="Tell us about yourself..."
          value={profile.bio}
          onChange={(e) =>
            setProfile({
              ...profile,
              bio: e.target.value,
            })
          }
          className="
            input
            mt-5
            resize-none
          "
        />

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSave}
            className="
              rounded-xl
              bg-violet-600
              px-6
              py-3
              font-medium
              transition
              hover:bg-violet-700
            "
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
