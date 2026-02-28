import React from "react";
import { ArrowRight } from "lucide-react";

export default function BannerSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-8xl px-4 py-10 sm:px-6 lg:px-[124px] lg:py-[72px]">
        {/* Banner Card */}
        <div className="relative overflow-hidden rounded-2xl bg-indigo-600 px-8 py-12 sm:px-12 lg:px-16 lg:py-14">
          {/* Diagonal dark shape on left */}
          <div
            className="absolute -left-10 bottom-0 top-0 w-[55%] bg-[#2A2AB8] lg:w-[48%]"
            style={{ clipPath: "polygon(0 0, 85% 0, 100% 100%, 0 100%)" }}
          />

          {/* Inner layout: text left, image right */}
          <div className="relative z-10 flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
            {/* Left: Text */}
            <div className="max-w-xs">
              <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Start posting <br /> jobs today
              </h2>
              <p className="mt-3 text-sm text-indigo-200">
                Start posting jobs for only $10.
              </p>
              <button className="mt-6 rounded-md border-2 border-white bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-indigo-600">
                Sign Up For Free
              </button>
            </div>

            {/* Right: Dashboard mockup screenshot */}
            <div className="w-full max-w-[540px] overflow-hidden rounded-xl shadow-2xl lg:mt-0">
              {/* Fake dashboard UI */}
              <div className="rounded-xl bg-white p-4 text-xs">
                {/* Top bar */}
                <div className="mb-3 flex items-center justify-between rounded-lg bg-slate-100 px-3 py-2">
                  <span className="font-bold text-slate-700">QuickHire</span>
                  <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-indigo-600 font-semibold">
                    Nomad ▾
                  </span>
                  <button className="rounded-md bg-indigo-600 px-3 py-1 text-white font-semibold">
                    + Post a Job
                  </button>
                </div>

                {/* Greeting */}
                <p className="mb-2 font-semibold text-slate-700">
                  Good morning, Maria
                </p>
                <p className="mb-3 text-slate-400 text-[10px]">
                  Here is your job listing statistics report from July 19 – July 25.
                </p>

                {/* Stats row */}
                <div className="mb-3 grid grid-cols-3 gap-2">
                  <div className="rounded-lg bg-indigo-600 px-3 py-2 text-white">
                    <p className="text-[10px] opacity-80">New candidates to review</p>
                    <p className="mt-1 text-lg font-bold">76</p>
                  </div>
                  <div className="rounded-lg bg-emerald-500 px-3 py-2 text-white">
                    <p className="text-[10px] opacity-80">Schedule for today</p>
                    <p className="mt-1 text-lg font-bold">3</p>
                  </div>
                  <div className="rounded-lg bg-violet-500 px-3 py-2 text-white">
                    <p className="text-[10px] opacity-80">Messages received</p>
                    <p className="mt-1 text-lg font-bold">24</p>
                  </div>
                </div>

                {/* Bottom two columns */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Chart placeholder */}
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="mb-1 font-semibold text-slate-600 text-[10px]">
                      Job Statistics
                    </p>
                    <div className="flex h-16 items-end gap-1">
                      {[40, 60, 35, 75, 50, 90, 65].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-sm"
                          style={{
                            height: `${h}%`,
                            backgroundColor:
                              i === 5 ? "#6366f1" : i % 2 === 0 ? "#fbbf24" : "#c7d2fe",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {/* Applicants */}
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="mb-1 font-semibold text-slate-600 text-[10px]">
                      Applicants Summary
                    </p>
                    <p className="text-2xl font-extrabold text-slate-800">67</p>
                    <p className="text-[10px] text-slate-400">Applicants</p>
                    <div className="mt-2 space-y-1">
                      {[
                        { label: "Full Time", pct: "60%", color: "bg-indigo-500" },
                        { label: "Part Time", pct: "25%", color: "bg-yellow-400" },
                        { label: "Freelance", pct: "15%", color: "bg-emerald-400" },
                      ].map((item) => (
                        <div key={item.label} className="flex items-center gap-1">
                          <span
                            className={`h-2 w-2 rounded-full ${item.color}`}
                          />
                          <span className="text-[10px] text-slate-500">
                            {item.label}
                          </span>
                          <span className="ml-auto text-[10px] font-semibold text-slate-600">
                            {item.pct}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}