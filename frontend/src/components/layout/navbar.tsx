"use client";

import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { getProfile } from "@/src/lib/local-storage";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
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
      window.removeEventListener(
        "profileUpdated",
        handleProfileUpdate,
      );
    };
  }, []);

  return (
    <header
      className="
        sticky top-0 z-40
        h-20
        px-4 md:px-8
        border-b border-slate-700/50
        bg-[#111827]/80
        backdrop-blur-xl
        flex items-center justify-between
      "
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="
            lg:hidden
            flex items-center justify-center
            h-10 w-10
            rounded-xl
            border border-slate-700
            bg-slate-900/50
            text-slate-400
            hover:text-white
            hover:border-blue-500/40
            hover:bg-slate-800
            active:border-blue-500/40
            transition-all duration-300
          "
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="font-bold text-lg md:text-xl text-white">
            Dashboard
          </h2>

          <p className="hidden md:block text-sm text-slate-400">
            Manage your career journey
          </p>
        </div>
      </div>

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
          transition-all
          duration-300
          hover:bg-blue-700
          hover:-translate-y-1
        "
      >
        {profile.name
          ? profile.name.charAt(0).toUpperCase()
          : "R"}
      </div>
    </header>
  );
}
