"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutDashboard,
  Briefcase,
  PlusCircle,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { getProfile } from "@/src/lib/local-storage";

interface SidebarProps {
  mobile?: boolean;
  onClose?: () => void;
}

const links = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Applications",
    href: "/applications",
    icon: Briefcase,
  },
  {
    title: "Add Application",
    href: "/add-application",
    icon: PlusCircle,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
];

export default function Sidebar({ mobile = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [profile, setProfile] = useState({
    name: "",
    jobTitle: "",
  });

  useEffect(() => {
    const handleProfileUpdate = () => {
      setProfile(getProfile());
    };

    handleProfileUpdate();

    window.addEventListener("profileUpdated", handleProfileUpdate);

    return () => {
      window.removeEventListener("profileUpdated", handleProfileUpdate);
    };
  }, []);
  return (
    <aside
      className={clsx(
        "w-full bg-[#0B0F19] border-r border-zinc-800/50 backdrop-blur-xl flex flex-col",
        mobile
          ? "h-screen"
          : "hidden lg:flex lg:w-72 lg:h-screen lg:sticky lg:top-0",
      )}
    >
      {" "}
      <div className="border-b border-zinc-800/50 p-6">
        {" "}
        <div className="flex items-start justify-between">
          {" "}
          <div>
            {" "}
            <h1 className="text-2xl font-bold gradient-text">Career Tracker Dashboard </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Career Management Platform
            </p>
          </div>
          {mobile && (
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="
            flex items-center justify-center
            h-10 w-10 max-[400px]:w-14
            rounded-xl
            border border-zinc-700
            bg-zinc-900/80
            text-zinc-400
            hover:text-white
            hover:border-zinc-500
            hover:bg-zinc-800
            transition-all duration-200
          "
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 sidebar-scroll">
        <div className="flex flex-col gap-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  if (mobile && onClose) {
                    onClose();
                  }
                }}
                className={clsx(
                  "flex items-center gap-4 rounded-2xl px-4 py-4 transition-all duration-200",
                  pathname === link.href
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white",
                )}
              >
                <Icon size={20} className="shrink-0" />

                <span className="font-medium">{link.title}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      <div className="border-t border-zinc-800/50 p-4">
        <div
          className="
        rounded-2xl
        bg-zinc-900/50
        p-3
        flex
        items-center
        gap-3
      "
        >
          <div
            className="
    h-11
    w-11
    rounded-full
    bg-gradient-to-br
    from-violet-500
    via-purple-500
    to-indigo-600
    flex
    items-center
    justify-center
    text-white
    font-bold
    shadow-lg
    shadow-violet-500/20
  "
          >
            {profile.name ? profile.name.charAt(0).toUpperCase() : "R"}
          </div>

          <div className="min-w-0">
            <h4 className="truncate font-medium text-sm">
              {profile.name || "Your Name"}
            </h4>

            <p className="truncate text-xs text-zinc-400">
              {profile.jobTitle || "Job Title"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
