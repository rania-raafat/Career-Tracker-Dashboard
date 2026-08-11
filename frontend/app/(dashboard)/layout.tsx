"use client";

import { useState } from "react";
import Sidebar from "@/src/components/layout/sidebar";
import Navbar from "@/src/components/layout/navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen text-white">
      <Sidebar />

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          />

          <div
            className="
              fixed
              top-0
              left-0
              z-50
              h-screen
              w-[85%]
              max-w-sm
              animate-slideIn
              lg:hidden
            "
          >
            <Sidebar
              mobile
              onClose={() => setOpen(false)}
            />
          </div>
        </>
      )}

      <div className="flex-1 min-w-0">
        <Navbar
          onMenuClick={() => setOpen(true)}
        />

        <main
          className="
            p-4
            md:p-6
            lg:p-8
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}
