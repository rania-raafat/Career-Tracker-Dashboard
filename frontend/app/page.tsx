"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <main
      className="
        min-h-screen
        bg-[#09090B]
        text-white
        flex
        items-center
        justify-center

        px-5
        py-12

        sm:px-8
        lg:px-12
      "
    >
      <div className="mx-auto w-full max-w-7xl">
        {/* Hero */}
        <div className="text-center">
          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-violet-500/20
              bg-violet-500/10
              px-4
              py-2
              text-sm
              text-violet-300
            "
          >
            <Sparkles size={16} />
            Career Tracker Dashboard
          </div>

          <h1
            className="
              mt-8
              text-4xl
              font-bold
              leading-tight

              sm:text-5xl
              lg:text-7xl
            "
          >
            Track Your Career
            <span className="block text-violet-500">Smarter</span>
          </h1>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              px-2
              text-base
              text-zinc-400

              sm:text-lg
              lg:text-xl
            "
          >
            Organize job applications, monitor interviews, analyze opportunities
            with AI, and stay on top of your career journey in one place.
          </p>

          <div
            className="
              mt-10
              flex
              flex-col
              items-center
              justify-center
              gap-4

              sm:flex-row
            "
          >
            <Link
              href="/dashboard"
              className="
                inline-flex
                items-center
                justify-center
                gap-2

                w-full
                sm:w-auto

                rounded-2xl
                bg-violet-600

                px-8
                py-4

                font-medium
                transition-all
                duration-300

                hover:bg-violet-700
                hover:scale-105
              "
            >
              Go To Dashboard
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Features */}
        <div
          className="
            mt-16

            grid
            grid-cols-1
            gap-6

            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {/* Card 1 */}
          <div
            className="
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900/40
              p-6

              transition-all
              duration-300

              hover:border-violet-500/30
              hover:-translate-y-1
            "
          >
            <div
              className="
                mb-4
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-violet-600/20
              "
            >
              <Briefcase size={22} />
            </div>

            <h3 className="text-xl font-semibold">Application Tracking</h3>

            <p className="mt-3 text-zinc-400">
              Manage all your applications, interviews, offers, and rejections
              from one organized dashboard.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900/40
              p-6

              transition-all
              duration-300

              hover:border-violet-500/30
              hover:-translate-y-1
            "
          >
            <div
              className="
                mb-4
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-violet-600/20
              "
            >
              <BarChart3 size={22} />
            </div>

            <h3 className="text-xl font-semibold">Analytics & Insights</h3>

            <p className="mt-3 text-zinc-400">
              Visualize your progress, track performance, and gain insights into
              your job search journey.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="
              rounded-3xl
              border
              border-zinc-800
              bg-zinc-900/40
              p-6

              transition-all
              duration-300

              hover:border-violet-500/30
              hover:-translate-y-1
            "
          >
            <div
              className="
                mb-4
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-violet-600/20
              "
            >
              <Sparkles size={22} />
            </div>

            <h3 className="text-xl font-semibold">Career Tools</h3>

            <p className="mt-3 text-zinc-400">
              Organize your applications, track opportunities, and manage your
              career growth from one centralized dashboard.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
