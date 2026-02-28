// If you use React 17+ with the new JSX transform, you can REMOVE this import.
// Keep it if your setup requires it.
import React from "react";

const companies = ["vodafone", "intel.", "TESLA", "AMD", "Talkit"];

export default function CompanySection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-slate-400">
          Companies we helped grow
        </p>

        <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-x-10 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {companies.map((name) => (
            <span
              key={name}
              className="select-none text-2xl font-semibold tracking-wide text-slate-300"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}