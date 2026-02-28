import React, { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import jobsData from "../../assets/data/jobs.json";

const tagColors = {
  Marketing: "bg-orange-100 text-orange-500",
  Design: "bg-green-100 text-green-500",
  Business: "bg-indigo-100 text-indigo-600",
  Technology: "bg-yellow-100 text-yellow-600",
  Engineering: "bg-blue-100 text-blue-600",
  Finance: "bg-pink-100 text-pink-500",
};

const typeColors = {
  "Full Time": "bg-green-50 text-green-600 border border-green-200",
  "Part Time": "bg-blue-50 text-blue-600 border border-blue-200",
  Freelance: "bg-orange-50 text-orange-500 border border-orange-200",
};

export default function FeaturedJobs() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index) => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.children[index];
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    setActiveIndex(index);
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.children[0]?.offsetWidth + 20;
    const index = Math.round(container.scrollLeft / cardWidth);
    setActiveIndex(index);
  };

  const handlePrev = () => scrollToIndex(Math.max(0, activeIndex - 1));
  const handleNext = () =>
    scrollToIndex(Math.min(jobsData.length - 1, activeIndex + 1));

  const JobCard = ({ job }) => (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md hover:border-indigo-300">
      <div className="flex items-center justify-between">
        <img
          src={job.logo}
          alt={job.company}
          className="h-10 w-10 rounded-full object-contain border border-slate-100"
        />
        <span
          className={`rounded-md px-2 py-1 text-xs font-semibold ${
            typeColors[job.type] ?? "bg-slate-100 text-slate-600"
          }`}
        >
          {job.type}
        </span>
      </div>

      <div className="mt-4">
        <h3 className="text-base font-bold text-slate-800">{job.title}</h3>
        <p className="mt-1 text-xs text-slate-400">
          {job.company}
          <span className="mx-1 text-slate-300">·</span>
          {job.location}
        </p>
      </div>

      <p className="mt-3 text-xs leading-5 text-slate-400 line-clamp-2">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              tagColors[tag] ?? "bg-slate-100 text-slate-500"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-[124px] lg:py-[72px]">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
            Featured <span className="text-sky-500">jobs</span>
          </h2>
          <a
            href="#"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors whitespace-nowrap"
          >
            Show all jobs <ArrowRight size={15} />
          </a>
        </div>

        <div className="sm:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide -mx-4 px-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {jobsData.map((job) => (
              <div key={job.id} className="snap-center shrink-0 w-[80vw] max-w-[300px]">
                <JobCard job={job} />
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="p-1.5 rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-30 transition"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex gap-1.5">
              {jobsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-5 bg-indigo-500" : "w-2 bg-slate-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={activeIndex === jobsData.length - 1}
              className="p-1.5 rounded-full border border-slate-200 text-slate-500 hover:bg-slate-100 disabled:opacity-30 transition"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-indigo-200 px-5 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              Show all jobs <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5">
          {jobsData.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}