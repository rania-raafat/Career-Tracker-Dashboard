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
        "w-full bg-[#111827] border-r border-slate-700/50 backdrop-blur-xl flex flex-col",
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
            <h1 className="text-2xl font-bold text-blue-400">Career Tracker</h1>
            <p className="mt-2 text-sm text-slate-400">
              Career Management Platform
            </p>
          </div>
          {mobile && (
            <button
              onClick={onClose}
              aria-label="Close menu"
              className="
                  flex items-center justify-center
                  h-10 w-10 max-[400px]:w-11
                  rounded-xl
                  border border-slate-700
                  bg-slate-900/80
                  text-slate-400
                  hover:text-white
                  hover:border-blue-500/40
                  hover:bg-slate-800
                  active:border-blue-500/40
                  transition-all duration-300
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
                  "flex items-center gap-4 rounded-2xl px-4 py-4 transition-all duration-300",
                  pathname === link.href
                    ? "bg-blue-600 text-white border border-blue-500/30 shadow-lg shadow-blue-600/20"
                    : `
                     text-slate-400
                    border border-transparent
                     hover:bg-slate-900
                     hover:text-white
                     hover:border-blue-500/30
                     active:bg-slate-900
                     active:text-white
                     active:border-blue-500/30
                    active:-translate-y-1
                  `,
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
             bg-slate-900/50
             border
             border-slate-700/50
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
                bg-blue-600
                flex
                items-center
                justify-center
                text-white
                font-bold
                shadow-lg
                shadow-blue-600/20
            "
          >
            {profile.name ? profile.name.charAt(0).toUpperCase() : "R"}
          </div>

          <div className="min-w-0">
            <h4 className="truncate font-medium text-sm text-white">
              {profile.name || "Your Name"}
            </h4>

            <p className="truncate text-xs text-slate-400">
              {profile.jobTitle || "Job Title"}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
