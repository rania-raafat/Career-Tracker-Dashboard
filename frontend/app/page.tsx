"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, TrendingUp, Target } from "lucide-react";

export default function Home() {
  return (
    <main
      className="
        bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.25),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(37,99,235,0.20),transparent_40%)]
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
              border-blue-500/20
              bg-blue-500/10
              px-4
              py-2
              text-sm
              text-blue-300
            "
          >
            <Briefcase size={16} />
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
            Stay Organized.
            <span className="block text-blue-400">
              Land Opportunities Faster.
            </span>
          </h1>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              px-2
              text-base
              text-slate-400
              sm:text-lg
              lg:text-xl
            "
          >
            Keep track of applications, interviews, offers, and career goals
            from one clean and organized dashboard designed to help you stay
            focused throughout your job search journey.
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
                  bg-blue-600
                  px-8
                  py-4
                  font-medium
                  transition-all
                  duration-300
                  hover:bg-blue-700
                  active:bg-blue-800
                  active:scale-95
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
            mt-20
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
              border-slate-700
              bg-slate-900
              p-6
              transition-all
              duration-300
              hover:border-blue-500/40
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
                bg-blue-500/10
                text-blue-400
              "
            >
              <Briefcase size={22} />
            </div>

            <h3 className="text-xl font-semibold">Application Tracking</h3>

            <p className="mt-3 text-slate-400">
              Track every application, interview, offer, and rejection in one
              organized workspace.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="
              rounded-3xl
              border
              border-slate-700
              bg-slate-900
              p-6
              transition-all
              duration-300
              hover:border-blue-500/40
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
                bg-blue-500/10
                text-blue-400
              "
            >
              <TrendingUp size={22} />
            </div>

            <h3 className="text-xl font-semibold">Progress Analytics</h3>

            <p className="mt-3 text-slate-400">
              Monitor your application activity and understand your progress
              with clear insights.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="
              rounded-3xl
              border
              border-slate-700
              bg-slate-900
              p-6
              transition-all
              duration-300
              hover:border-blue-500/40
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
                bg-blue-500/10
                text-blue-400
              "
            >
              <Target size={22} />
            </div>

            <h3 className="text-xl font-semibold">Career Growth</h3>

            <p className="mt-3 text-slate-400">
              Stay focused on your goals, organize opportunities, and build a
              consistent career strategy.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
