import { cn } from "@/lib/utils";

export default function Hero({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn("relative h-screen w-full overflow-hidden", className)}
      {...props}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        {/* <source src="/logs.mp4" type="video/mp4" /> */}
      </video>

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-bold text-white sm:text-6xl md:text-7xl">
          Watch your logs come alive
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Real-time log streaming, instant search, and live tailing —
          built for developers who can't afford to miss a line.
        </p>
        <div className="flex gap-4 items-center justify-center ">
            <button className="mt-8 rounded-lg bg-white px-4 py-3 font-semibold text-black">
                Get started
            </button>
            <button className="mt-8 rounded-lg bg-white px-4 py-3 font-semibold text-black">
                Try web version
            </button>
        </div>
      </div>
    </section>
  );
}
