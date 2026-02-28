import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Trash2,
  Loader2,
  Search,
  Briefcase,
  MapPin,
  Building2,
  Tag,
  AlertTriangle,
  X,
  Plus,
  Calendar,
} from "lucide-react";

const categoryColors = {
  Engineering: "bg-blue-50 text-blue-600 border border-blue-100",
  Design: "bg-purple-50 text-purple-600 border border-purple-100",
  Marketing: "bg-orange-50 text-orange-600 border border-orange-100",
  Management: "bg-green-50 text-green-600 border border-green-100",
  Finance: "bg-pink-50 text-pink-600 border border-pink-100",
};

const typeColors = {
  "Full-Time": "bg-green-50 text-green-600 border border-green-100",
  "Part-Time": "bg-yellow-50 text-yellow-600 border border-yellow-100",
  Remote: "bg-sky-50 text-sky-600 border border-sky-100",
  Contract: "bg-red-50 text-red-600 border border-red-100",
  Internship: "bg-indigo-50 text-indigo-600 border border-indigo-100",
};

function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-slate-200 shrink-0" />
          <div className="space-y-2">
            <div className="h-3.5 w-36 rounded bg-slate-200" />
            <div className="h-3 w-24 rounded bg-slate-200" />
          </div>
        </div>
      </td>
      <td className="px-5 py-4">
        <div className="h-3.5 w-28 rounded bg-slate-200" />
      </td>
      <td className="px-5 py-4">
        <div className="h-6 w-20 rounded-full bg-slate-200" />
      </td>
      <td className="px-5 py-4">
        <div className="h-6 w-16 rounded-full bg-slate-200" />
      </td>
      <td className="px-5 py-4">
        <div className="h-3.5 w-24 rounded bg-slate-200" />
      </td>
      <td className="px-5 py-4">
        <div className="h-8 w-8 rounded-lg bg-slate-200 ml-auto" />
      </td>
    </tr>
  );
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-slate-200 shrink-0" />
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="h-3 w-20 rounded bg-slate-200" />
          </div>
        </div>
        <div className="h-8 w-8 rounded-lg bg-slate-200 shrink-0" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <div className="h-5 w-16 rounded-full bg-slate-200" />
        <div className="h-5 w-20 rounded-full bg-slate-200" />
        <div className="h-5 w-24 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}

function ConfirmModal({ job, onConfirm, onCancel, deleting }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-sm rounded-2xl bg-white shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
            <AlertTriangle size={22} className="text-red-500" />
          </div>
          <button
            onClick={onCancel}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 transition"
          >
            <X size={18} />
          </button>
        </div>
        <h3 className="text-lg font-extrabold text-slate-800">
          Delete Job?
        </h3>
        <p className="mt-2 text-sm text-slate-400 leading-relaxed">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-700">
            {job?.title}
          </span>{" "}
          at{" "}
          <span className="font-semibold text-slate-700">
            {job?.company}
          </span>
          ? This action cannot be undone.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            disabled={deleting}
            className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={deleting}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white hover:bg-red-600 transition disabled:opacity-70"
          >
            {deleting ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={15} />
                Delete
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminJobListPage() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState("");
  const [search, setSearch] = useState("");
  const [jobToDelete, setJobToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setServerError("");
        const res = await axios.get("http://localhost:5002/jobs");
        if (isMounted) setJobs(res.data);
      } catch {
        if (isMounted)
          setServerError("Failed to load jobs. Please try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchJobs();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await axios.delete(
        `http://localhost:5002/jobs/${jobToDelete._id}`
      );
      setJobs((prev) =>
        prev.filter((j) => j._id !== jobToDelete._id)
      );
      setJobToDelete(null);
    } catch {
      setServerError("Failed to delete job. Please try again.");
      setJobToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  const filtered = jobs.filter((job) => {
    const q = search.toLowerCase();
    return (
      job.title?.toLowerCase().includes(q) ||
      job.company?.toLowerCase().includes(q) ||
      job.location?.toLowerCase().includes(q) ||
      job.category?.toLowerCase().includes(q)
    );
  });

  const getAvatarUrl = (name) => {
    const n = encodeURIComponent(name?.trim() || "C");
    return `https://ui-avatars.com/api/?name=${n}&background=6366f1&color=fff&size=64`;
  };

  const formatDate = (dateStr) =>
    dateStr
      ? new Date(dateStr).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "—";

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
              Job Listings
            </h1>
            <p className="mt-0.5 text-sm text-slate-400">
              {loading
                ? "Loading..."
                : `${jobs.length} job${
                    jobs.length !== 1 ? "s" : ""
                  } posted`}
            </p>
          </div>
          <button
            onClick={() => navigate("/admin/add-job")}
            className="flex items-center gap-2 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition sm:self-auto"
          >
            <Plus size={16} /> Add New Job
          </button>
        </div>

        {serverError && (
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            <AlertTriangle size={16} className="shrink-0" />
            {serverError}
          </div>
        )}

        <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition">
          <Search size={17} className="text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, company, location or category..."
            className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="shrink-0 text-slate-400 hover:text-slate-600 transition"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="hidden md:block rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Briefcase size={13} /> Job
                    </div>
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <MapPin size={13} /> Location
                    </div>
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Tag size={13} /> Category
                    </div>
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                    Type
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wide text-slate-400">
                    Posted
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-bold uppercase tracking-wide text-slate-400">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading &&
                  Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonRow key={i} />
                  ))}

                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-16 text-center">
                      <div className="text-4xl mb-3">📋</div>
                      <p className="text-sm font-semibold text-slate-500">
                        {search
                          ? "No jobs match your search."
                          : "No jobs posted yet."}
                      </p>
                      {search && (
                        <button
                          onClick={() => setSearch("")}
                          className="mt-2 text-xs text-indigo-500 hover:underline"
                        >
                          Clear search
                        </button>
                      )}
                    </td>
                  </tr>
                )}

                {!loading &&
                  filtered.map((job) => (
                    <tr
                      key={job._id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-1">
                            <img
                              src={job.logo}
                              alt={job.company}
                              className="h-7 w-7 object-contain"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = getAvatarUrl(
                                  job.company
                                );
                              }}
                            />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800 leading-tight">
                              {job.title}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                              <Building2 size={11} /> {job.company}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="flex items-center gap-1.5 text-sm text-slate-500">
                          <MapPin
                            size={13}
                            className="text-slate-300 shrink-0"
                          />
                          {job.location}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            categoryColors[job.category] ??
                            "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {job.category}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            typeColors[job.type] ??
                            "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {job.type}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm text-slate-400">
                          {formatDate(job.created_at)}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setJobToDelete(job)}
                          className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-red-100 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition"
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {!loading && filtered.length > 0 && (
            <div className="border-t border-slate-100 px-5 py-3 bg-slate-50">
              <p className="text-xs text-slate-400">
                Showing{" "}
                <span className="font-semibold text-slate-600">
                  {filtered.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-slate-600">
                  {jobs.length}
                </span>{" "}
                jobs
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 md:hidden">
          {loading &&
            Array.from({ length: 5 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}

          {!loading && filtered.length === 0 && (
            <div className="rounded-2xl border border-slate-100 bg-white py-14 text-center shadow-sm">
              <div className="text-4xl mb-3">📋</div>
              <p className="text-sm font-semibold text-slate-500">
                {search
                  ? "No jobs match your search."
                  : "No jobs posted yet."}
              </p>
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="mt-2 text-xs text-indigo-500 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}

          {!loading &&
            filtered.map((job) => (
              <div
                key={job._id}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-1">
                      <img
                        src={job.logo}
                        alt={job.company}
                        className="h-8 w-8 object-contain"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = getAvatarUrl(
                            job.company
                          );
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {job.title}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                        <Building2
                          size={11}
                          className="shrink-0"
                        />
                        <span className="truncate">
                          {job.company}
                        </span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setJobToDelete(job)}
                    className="flex shrink-0 items-center justify-center h-9 w-9 rounded-lg border border-red-100 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      categoryColors[job.category] ??
                      "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {job.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      typeColors[job.type] ??
                      "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {job.type}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-50 pt-3">
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <MapPin
                      size={11}
                      className="text-slate-300 shrink-0"
                    />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Calendar
                      size={11}
                      className="text-slate-300 shrink-0"
                    />
                    {formatDate(job.created_at)}
                  </span>
                </div>
              </div>
            ))}

          {!loading && filtered.length > 0 && (
            <p className="pb-2 text-center text-xs text-slate-400">
              Showing{" "}
              <span className="font-semibold text-slate-600">
                {filtered.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-slate-600">
                {jobs.length}
              </span>{" "}
              jobs
            </p>
          )}
        </div>
      </div>

      {jobToDelete && (
        <ConfirmModal
          job={jobToDelete}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setJobToDelete(null)}
          deleting={deleting}
        />
      )}
    </div>
  );
}