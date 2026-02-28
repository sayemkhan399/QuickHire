import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import axios from "axios";
import { Link } from "react-router-dom";

const tagColors = {
  Marketing: "bg-orange-50 text-orange-400 border border-orange-200",
  Design: "bg-purple-50 text-purple-500 border border-purple-200",
  Developer: "bg-blue-50 text-blue-500 border border-blue-200",
  Management: "bg-green-50 text-green-500 border border-green-200",
  Finance: "bg-pink-50 text-pink-500 border border-pink-200",
  Engineering: "bg-yellow-50 text-yellow-600 border border-yellow-200",
};

const typeColor = "bg-green-50 text-green-600 border border-green-200";

function JobRow({ job }) {
  return (
    <Link to={`/jobs/${job._id}`}>
      <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm transition hover:shadow-md hover:border-indigo-200 cursor-pointer">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-1">
          <img
            src={job.logo}
            alt={job.company}
            className="h-9 w-9 object-contain"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = `https://ui-avatars.com/api/?name=${job.company}&background=6366f1&color=fff&size=64`;
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-slate-800">
            {job.title}
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            {job.company}
            <span className="mx-1 text-slate-300">•</span>
            {job.location}
          </p>

          <div className="mt-2 flex flex-wrap gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${typeColor}`}
            >
              {job.type}
            </span>
            {job.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  tagColors[tag] ?? "bg-slate-100 text-slate-500"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function LatestJobs() {
  const [latestJobs, setLatestJobs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5002/jobs")
      .then((res) => {
        setLatestJobs(res.data);
      })
      .catch((err) => {
        console.error("Error fetching jobs:", err);
      });
  }, []);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-[124px] lg:py-[72px]">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
            Latest <span className="text-sky-400">jobs</span>{" "}
            <span className="text-indigo-500">open</span>
          </h2>

          <a
            href="#"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            Show all jobs <ArrowRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {latestJobs.map((job) => (
            <JobRow key={job.id} job={job} />
          ))}
        </div>

        <div className="mt-6 flex justify-center sm:hidden">
          <a
            href="#"
            className="flex items-center gap-2 rounded-xl border border-indigo-200 px-6 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
          >
            Show all jobs <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}