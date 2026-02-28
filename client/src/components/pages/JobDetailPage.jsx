import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  MapPin,
  Building2,
  Clock,
  Briefcase,
  DollarSign,
  Calendar,
  ArrowLeft,
  CheckCircle2,
  Tag,
  Share2,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
} from "lucide-react";
import ApplyNowForm from "../forms/ApplyNowForm"; 

const tagColors = {
  Marketing: "bg-orange-50 text-orange-500 border border-orange-200",
  Design: "bg-purple-50 text-purple-500 border border-purple-200",
  Developer: "bg-blue-50 text-blue-500 border border-blue-200",
  Management: "bg-green-50 text-green-600 border border-green-200",
  Engineering: "bg-yellow-50 text-yellow-600 border border-yellow-200",
  Finance: "bg-pink-50 text-pink-500 border border-pink-200",
};

const categoryColors = {
  Marketing: "bg-orange-100 text-orange-600",
  Design: "bg-purple-100 text-purple-600",
  Engineering: "bg-blue-100 text-blue-600",
  Management: "bg-green-100 text-green-600",
  Finance: "bg-pink-100 text-pink-600",
};


function InfoBadge({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-500">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-[11px] text-slate-400 font-medium">{label}</p>
        <p className="text-sm font-bold text-slate-700">{value}</p>
      </div>
    </div>
  );
}


function Section({ title, children }) {
  return (
    <div className="mt-8">
      <h3 className="mb-4 text-lg font-bold text-slate-800 flex items-center gap-2">
        <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
        {title}
      </h3>
      {children}
    </div>
  );
}


function JobDetailSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-10 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-[124px]">
          <div className="h-5 w-24 bg-slate-200 rounded animate-pulse" />
          <div className="h-4 w-20 bg-slate-200 rounded animate-pulse" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-[124px] lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm animate-pulse">
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 rounded-2xl bg-slate-200" />
                <div className="flex-1 space-y-3">
                  <div className="h-4 w-20 bg-slate-200 rounded" />
                  <div className="h-7 w-64 bg-slate-200 rounded" />
                  <div className="h-4 w-48 bg-slate-200 rounded" />
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                <div className="h-6 w-16 bg-slate-200 rounded-full" />
                <div className="h-6 w-20 bg-slate-200 rounded-full" />
              </div>
              <div className="my-6 h-px bg-slate-100" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-slate-200 rounded" />
                <div className="h-4 w-5/6 bg-slate-200 rounded" />
                <div className="h-4 w-4/6 bg-slate-200 rounded" />
              </div>
            </div>
     
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm animate-pulse"
              >
                <div className="h-5 w-40 bg-slate-200 rounded mb-4" />
                <div className="space-y-3">
                  {[1, 2, 3].map((j) => (
                    <div key={j} className="flex items-start gap-3">
                      <div className="h-4 w-4 bg-slate-200 rounded-full" />
                      <div className="h-4 w-full bg-slate-200 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>


          <div className="space-y-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm animate-pulse"
              >
                <div className="h-5 w-32 bg-slate-200 rounded mb-4" />
                <div className="space-y-3">
                  <div className="h-10 w-full bg-slate-200 rounded-xl" />
                  <div className="h-10 w-full bg-slate-200 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false); // ✅ modal state


  useEffect(() => {
    let isMounted = true;

    const fetchJob = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`http://localhost:5002/jobs/${id}`); 

        if (isMounted) {
          setJob(res.data);
        }
      } catch (err) {
        if (isMounted) {
          const status = err.response?.status;
          if (status === 404) {
            setError("Job not found");
          } else if (status === 400) {
            setError("Invalid job ID");
          } else {
            setError("Failed to load job details. Please try again.");
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchJob();

    return () => {
      isMounted = false;
    };
  }, [id]);


  useEffect(() => {
    if (job) {
      const originalTitle = document.title;
      document.title = `${job.title} at ${job.company} | QuickHire`;

      return () => {
        document.title = originalTitle;
      };
    }
  }, [job]);


  const handleShare = async () => {
    const shareData = {
      title: job?.title,
      text: `Check out this job: ${job?.title} at ${job?.company}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Error sharing:", err);
        alert("Could not share. Link copied to clipboard instead.");
        navigator.clipboard.writeText(window.location.href);
      }
    }
  };

  const handleApply = () => setShowApplyModal(true);


  if (loading) {
    return <JobDetailSkeleton />;
  }


  if (error || !job) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
        <div className="text-6xl">🔍</div>
        <h2 className="text-2xl font-bold text-slate-800">Job not found</h2>
        <p className="text-slate-400 max-w-md">
          {error || "The job you're looking for doesn't exist or has been removed."}
        </p>
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            <ArrowLeft size={16} /> Go Back
          </button>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition"
          >
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }


  const postedDate = new Date(job.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const daysAgo = Math.floor(
    (new Date() - new Date(job.created_at)) / (1000 * 60 * 60 * 24)
  );

  const getAvatarUrl = (companyName, size = 128) => {
    const name = encodeURIComponent(companyName?.trim() || "Company");
    return `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff&size=${size}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Top Nav Bar ── */}
      <div className="sticky top-0 z-10 border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-[124px]">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Back to Jobs</span>
          </button>
          <span className="text-xs text-slate-400">
            Posted {daysAgo === 0 ? "today" : `${daysAgo} days ago`}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-[124px] lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">


          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">


              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-1.5">
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="h-12 w-12 object-contain"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = getAvatarUrl(job.company, 128);
                      }}
                    />
                  </div>
                  <div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        categoryColors[job.category] ?? "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {job.category}
                    </span>
                    <h1 className="mt-2 text-2xl font-extrabold text-slate-800 sm:text-3xl">
                      {job.title}
                    </h1>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Building2 size={12} /> {job.company}
                      </span>
                      <span className="text-slate-200">•</span>
                      <span className="flex items-center gap-1">
                        <MapPin size={12} /> {job.location}
                      </span>
                      <span className="text-slate-200">•</span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {postedDate}
                      </span>
                    </div>
                  </div>
                </div>
              </div>


              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                  {job.type}
                </span>
                {job.tags?.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      tagColors[tag] ?? "bg-slate-100 text-slate-500 border border-slate-200"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="my-6 h-px bg-slate-100" />

      
              <p className="text-sm leading-7 text-slate-500 whitespace-pre-line">
                {job.description}
              </p>


              {job.responsibilities?.length > 0 && (
                <Section title="Key Responsibilities">
                  <ul className="space-y-2.5">
                    {job.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-indigo-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {job.requirements?.length > 0 && (
                <Section title="Requirements">
                  <ul className="space-y-2.5">
                    {job.requirements.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-sky-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Section>
              )}


              {job.benefits?.length > 0 && (
                <Section title="What We Offer">
                  <div className="flex flex-wrap gap-2">
                    {job.benefits.map((benefit, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600"
                      >
                        <Tag size={11} />
                        {benefit}
                      </span>
                    ))}
                  </div>
                </Section>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-5">

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

              <button
                onClick={handleApply}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
              >
                Apply Now
              </button>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSaved((p) => !p)}
                  className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition ${
                    saved
                      ? "border-indigo-200 bg-indigo-50 text-indigo-600"
                      : "border-slate-200 text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                  {saved ? "Saved" : "Save"}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition"
                >
                  <Share2 size={16} /> Share
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-base font-bold text-slate-800">Job Overview</h3>
              <div className="grid grid-cols-1 gap-3">
                {job.salary && (
                  <InfoBadge icon={DollarSign} label="Salary Range" value={job.salary} />
                )}
                <InfoBadge icon={Briefcase} label="Job Type" value={job.type} />
                {job.experience && (
                  <InfoBadge icon={Clock} label="Experience" value={job.experience} />
                )}
                <InfoBadge icon={MapPin} label="Location" value={job.location} />
                <InfoBadge icon={Building2} label="Company" value={job.company} />
                <InfoBadge icon={Calendar} label="Date Posted" value={postedDate} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-base font-bold text-slate-800">About the Company</h3>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50">
                  <img
                    src={job.logo}
                    alt={job.company}
                    className="h-9 w-9 object-contain"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = getAvatarUrl(job.company, 64);
                    }}
                  />
                </div>
                <div>
                  <p className="font-bold text-slate-800">{job.company}</p>
                  <p className="text-xs text-slate-400">{job.location}</p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-400">
                {job.company} is a forward-thinking company focused on building
                world-class products and fostering a culture of innovation and
                collaboration.
              </p>
              <a
                href="#"
                className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl border border-indigo-100 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition"
              >
                View Company Profile <ExternalLink size={14} />
              </a>
            </div>

          </div>
        </div>
      </div>


      {showApplyModal && (
        <ApplyNowForm
          jobTitle={job.title}
          company={job.company}
          onClose={() => setShowApplyModal(false)}
        />
      )}
    </div>
  );
}