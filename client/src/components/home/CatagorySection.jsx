import React, { useState } from "react";
import {
  Paintbrush,
  BarChart2,
  Megaphone,
  Camera,
  Monitor,
  Code2,
  Briefcase,
  Users,
  ArrowRight,
} from "lucide-react";

const categories = [
  { icon: Paintbrush, title: "Design", jobs: 235 },
  { icon: BarChart2, title: "Sales", jobs: 756 },
  { icon: Megaphone, title: "Marketing", jobs: 140 },
  { icon: Camera, title: "Finance", jobs: 325 },
  { icon: Monitor, title: "Technology", jobs: 436 },
  { icon: Code2, title: "Engineering", jobs: 542 },
  { icon: Briefcase, title: "Business", jobs: 211 },
  { icon: Users, title: "Human Resource", jobs: 346 },
];

export default function CategorySection() {
  const [active, setActive] = useState("Marketing");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-8xl px-4 py-12 sm:px-6 lg:px-[124px] lg:py-[72px]">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
            Explore by{" "}
            <span className="text-sky-500">category</span>
          </h2>
          <a
            href="#"
            className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors whitespace-nowrap"
          >
            Show all jobs <ArrowRight size={15} />
          </a>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = active === cat.title;

            return (
              <button
                key={cat.title}
                onClick={() => setActive(cat.title)}
                className={`text-left flex flex-col gap-5 rounded-xl border p-6 transition-all duration-200 hover:shadow-md focus:outline-none
                  ${
                    isActive
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : "bg-white border-slate-200 text-slate-800 hover:border-indigo-300"
                  }`}
              >
                {/* Icon */}
                <Icon
                  size={34}
                  className={isActive ? "text-white" : "text-indigo-600"}
                />

                {/* Title */}
                <div>
                  <h3
                    className={`text-lg font-bold ${
                      isActive ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {cat.title}
                  </h3>

                  {/* Jobs count + arrow */}
                  <p
                    className={`mt-1 flex items-center gap-2 text-sm ${
                      isActive ? "text-indigo-200" : "text-slate-400"
                    }`}
                  >
                    {cat.jobs} jobs available
                    <ArrowRight
                      size={14}
                      className={isActive ? "text-white" : "text-indigo-600"}
                    />
                  </p>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}