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
      window.removeEventListener("profileUpdated", handleProfileUpdate);
    };
  }, []);
  return (
    <header
      className="
      sticky top-0 z-40
      h-20
      px-4 md:px-8
      border-b border-zinc-800/50
      bg-black/20 backdrop-blur-xl
      flex items-center justify-between
      "
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="
          lg:hidden
          p-2
          rounded-lg
          hover:bg-zinc-800
          transition
          "
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="font-bold text-lg md:text-xl">Dashboard</h2>

          <p className="hidden md:block text-sm text-zinc-400">
            Manage your career journey
          </p>
        </div>
      </div>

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
    </header>
  );
}
