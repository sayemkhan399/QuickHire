import React from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";
import img from "../../assets/hero.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F8F8FD]">
      <div className="pointer-events-none absolute inset-0">
        <svg
          className="absolute -right-24 top-10 h-105 w-190 opacity-40 md:opacity-60"
          viewBox="0 0 760 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 40L420 0L740 120V350L420 420L100 300V40Z"
            stroke="#B9B9FF"
            strokeWidth="3"
          />
          <path
            d="M170 80L420 50L670 140V320L420 380L170 290V80Z"
            stroke="#B9B9FF"
            strokeWidth="3"
          />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-0 lg:min-h-[600px] lg:flex lg:items-center">
        <div className="grid items-center gap-10 w-full lg:grid-cols-2">

          <div className="relative z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 sm:text-5xl lg:text-[56px] lg:leading-[1.15] lg:text-slate-900">
              Discover <br />
              more than{" "}
              <span className="relative inline-block text-sky-500 lg:text-[#2557D6]">
                5000+ Jobs
                <span className="pointer-events-none absolute -bottom-3 left-0 h-[10px] w-full">
                  <svg
                    viewBox="0 0 300 24"
                    className="h-full w-full"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 16C60 10 103 8 150 10C199 12 248 10 294 6"
                      stroke="#2DA7FF"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 22C64 16 106 14 152 16C201 18 250 16 290 12"
                      stroke="#2DA7FF"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.75"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-6 text-slate-500 sm:text-base lg:text-slate-400 lg:mt-5">
              Great platform for the job seeker that searching for new career
              heights and passionate about startups.
            </p>

            <div className="mt-8 lg:mt-8">
              <div className="rounded-lg bg-white shadow-[0_18px_40px_rgba(15,23,42,0.10)] ring-1 ring-slate-200 lg:rounded-xl lg:shadow-[0_8px_32px_rgba(15,23,42,0.12)]">
                <div className="grid gap-3 p-3 sm:grid-cols-[1fr_1fr_auto] sm:items-center sm:gap-0 sm:p-4 lg:grid-cols-[1fr_auto_1fr_auto_auto] lg:p-2 lg:pl-4 lg:items-center lg:gap-0">

                  <label className="flex items-center gap-3 rounded-md px-3 py-3 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-sky-400 sm:rounded-none sm:ring-0 sm:focus-within:ring-0 sm:pr-4 lg:px-2 lg:py-3 lg:ring-0 lg:rounded-none lg:border-0">
                    <Search className="h-5 w-5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      placeholder="Job title or keyword"
                      className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                    />
                  </label>

                  <div className="hidden h-8 w-px bg-slate-200 lg:block lg:mx-2" />

                  <label className="flex items-center gap-3 rounded-md px-3 py-3 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-sky-400 sm:rounded-none sm:ring-0 sm:focus-within:ring-0 sm:px-4 lg:px-2 lg:py-3 lg:ring-0 lg:rounded-none">
                    <MapPin className="h-5 w-5 text-slate-400 shrink-0" />
                    <select
                      className="w-full appearance-none bg-transparent pr-7 text-sm text-slate-700 focus:outline-none"
                      defaultValue="Florence, Italy"
                    >
                      <option>Florence, Italy</option>
                      <option>London, UK</option>
                      <option>Berlin, Germany</option>
                      <option>Remote</option>
                    </select>
                    <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                  </label>

                  <button
                    type="button"
                    className="w-full rounded-md bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:ml-3 sm:w-auto sm:rounded lg:ml-2 lg:rounded-lg lg:bg-[#4640DE] lg:px-8 lg:py-[14px] lg:text-sm lg:font-bold lg:hover:bg-indigo-700"
                  >
                    Search my job
                  </button>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-500 sm:text-sm lg:mt-4">
                <span className="font-semibold text-slate-600 lg:text-slate-700">Popular :</span>{" "}
                UI Designer, UX Researcher, Android, Admin
              </p>
            </div>
          </div>

          <div className="relative z-10 hidden lg:flex lg:items-end lg:justify-end lg:self-stretch lg:overflow-hidden">
            <img
              src={img}
              alt="Hero"
              className="h-auto w-full max-h-[560px] object-contain object-bottom lg:max-h-[620px] lg:w-auto lg:max-w-full lg:object-contain lg:ml-auto"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
}