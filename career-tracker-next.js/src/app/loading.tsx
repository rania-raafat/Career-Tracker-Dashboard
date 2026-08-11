export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#08090A]">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10">
          <div
            className="
              h-8
              w-8
              animate-spin
              rounded-full
              border-2
              border-blue-500/20
              border-t-blue-500
            "
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Career Tracker
        </h2>

        <p className="mt-2 text-zinc-400">
          Loading your dashboard...
        </p>
      </div>
    </div>
  );
}