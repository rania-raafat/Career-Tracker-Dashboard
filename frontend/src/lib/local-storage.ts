import { Application } from "@/src/types/application";
import { Profile } from "@/src/types/profile";

const PROFILE_KEY = "profile";
const STORAGE_KEY = "applications";

const defaultApplications: Application[] = [
  {
    id: "1",
    company: "Google",
    position: "Frontend Intern",
    location: "Remote",
    status: "Interview",
    applicationDate: "2026-08-01",
    notes: "Technical interview scheduled",
  },
  {
    id: "2",
    company: "Microsoft",
    position: "React Developer",
    location: "Cairo",
    status: "Applied",
    applicationDate: "2026-07-28",
    notes: "",
  },
  {
    id: "3",
    company: "Amazon",
    position: "Software Engineer Intern",
    location: "Remote",
    status: "Rejected",
    applicationDate: "2026-07-20",
    notes: "",
  },
];

export function getApplications(): Application[] {
  if (typeof window === "undefined") {
    return defaultApplications;
  }

  const data = localStorage.getItem(STORAGE_KEY);

  const userApplications: Application[] = data
    ? JSON.parse(data)
    : [];

  return [...defaultApplications, ...userApplications];
}

export function saveApplication(
  application: Application,
) {
  if (typeof window === "undefined") {
    return;
  }

  const data = localStorage.getItem(STORAGE_KEY);

  const userApplications: Application[] = data
    ? JSON.parse(data)
    : [];

  userApplications.push(application);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(userApplications),
  );

  window.dispatchEvent(
    new Event("applicationsUpdated"),
  );
}

export function updateApplication(
  updatedApplication: Application,
) {
  const data = localStorage.getItem(STORAGE_KEY);

  const userApplications: Application[] = data
    ? JSON.parse(data)
    : [];

  const updated = userApplications.map((app) =>
    app.id === updatedApplication.id
      ? updatedApplication
      : app,
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated),
  );

  window.dispatchEvent(
    new Event("applicationsUpdated"),
  );
}

export function deleteApplication(id: string) {
  const data = localStorage.getItem(STORAGE_KEY);

  const userApplications: Application[] = data
    ? JSON.parse(data)
    : [];

  const updated = userApplications.filter(
    (app) => app.id !== id,
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated),
  );

  window.dispatchEvent(
    new Event("applicationsUpdated"),
  );
}

export function getProfile(): Profile {
  const defaultProfile: Profile = {
    name: "",
    jobTitle: "",
    email: "",
    university: "",
    major: "",
    graduationYear: "",
    linkedin: "",
    github: "",
    portfolio: "",
    bio: "",
    avatar: "",
  };

  if (typeof window === "undefined") {
    return defaultProfile;
  }

  const data = localStorage.getItem(PROFILE_KEY);

  return data
    ? {
        ...defaultProfile,
        ...JSON.parse(data),
      }
    : defaultProfile;
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

  window.dispatchEvent(new Event("profileUpdated"));
}
