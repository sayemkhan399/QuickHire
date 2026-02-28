import React, { useState } from "react";
import { X, User, Mail, Link, FileText, CheckCircle, Loader2 } from "lucide-react";
import axios from "axios";

const initialData = {
  name: "",
  email: "",
  resumeLink: "",
  coverNote: "",
};

function validateForm(data) {
  const errors = {};
  if (!data.name.trim()) {
    errors.name = "Full name is required.";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!data.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.resumeLink.trim()) {
    errors.resumeLink = "Resume link is required.";
  } else {
    try {
      const url = new URL(data.resumeLink.trim());
      if (!["http:", "https:"].includes(url.protocol)) {
        errors.resumeLink = "URL must start with http:// or https://";
      }
    } catch {
      errors.resumeLink =
        "Please enter a valid URL (e.g. https://drive.google.com/...).";
    }
  }
  if (!data.coverNote.trim()) {
    errors.coverNote = "Cover note is required.";
  } else if (data.coverNote.trim().length < 30) {
    errors.coverNote = "Cover note must be at least 30 characters.";
  } else if (data.coverNote.trim().length > 1000) {
    errors.coverNote = "Cover note must be under 1000 characters.";
  }
  return errors;
}

export default function ApplyNowForm({
  jobId,
  jobTitle = "Brand Designer",
  company = "Dropbox",
  onClose,
}) {
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldErrors = validateForm(formData);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const updated = { ...formData, [name]: value };
      const fieldErrors = validateForm(updated);
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      resumeLink: true,
      coverNote: true,
    });
    const allErrors = validateForm(formData);
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) return;

    try {
      setSubmitting(true);
      setServerError("");
      await axios.post("http://localhost:5002/applications", {
        jobId,
        jobTitle,
        company,
        name: formData.name.trim(),
        email: formData.email.trim(),
        resumeLink: formData.resumeLink.trim(),
        coverNote: formData.coverNote.trim(),
        appliedAt: new Date().toISOString(),
      });
      setSubmitted(true);
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Failed to submit application. Please try again.";
      setServerError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData(initialData);
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setServerError("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto">
        {submitted ? (
          <div className="p-10 text-center">
            <CheckCircle
              className="mx-auto mb-4 text-indigo-600"
              size={56}
            />
            <h2 className="text-2xl font-extrabold text-slate-800">
              Application Sent!
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Thank you{" "}
              <span className="font-semibold text-slate-600">
                {formData.name}
              </span>
              ! Your application for{" "}
              <span className="font-semibold text-indigo-600">
                {jobTitle}
              </span>{" "}
              at{" "}
              <span className="font-semibold text-slate-600">
                {company}
              </span>{" "}
              has been submitted successfully.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleReset}
                className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
              >
                Apply Again
              </button>
              <button
                onClick={onClose}
                className="flex-1 rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between rounded-t-2xl bg-indigo-600 px-6 py-5">
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Apply Now
                </h2>
                <p className="mt-0.5 text-sm text-indigo-200">
                  {jobTitle} — {company}
                </p>
              </div>
              {onClose && (
                <button
                  onClick={onClose}
                  className="rounded-full p-1 text-indigo-200 hover:bg-indigo-500 hover:text-white transition"
                >
                  <X size={20} />
                </button>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="px-6 py-7 space-y-5"
            >
              {serverError && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {serverError}
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition ${
                    errors.name && touched.name
                      ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                      : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
                  }`}
                >
                  <User
                    size={17}
                    className={
                      errors.name && touched.name
                        ? "text-red-400"
                        : "text-slate-400"
                    }
                  />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={() => handleBlur("name")}
                    placeholder="e.g. John Smith"
                    className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {errors.name && touched.name && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition ${
                    errors.email && touched.email
                      ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                      : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
                  }`}
                >
                  <Mail
                    size={17}
                    className={
                      errors.email && touched.email
                        ? "text-red-400"
                        : "text-slate-400"
                    }
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur("email")}
                    placeholder="e.g. john@example.com"
                    className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Resume Link <span className="text-red-500">*</span>
                </label>
                <div
                  className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition ${
                    errors.resumeLink && touched.resumeLink
                      ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                      : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
                  }`}
                >
                  <Link
                    size={17}
                    className={
                      errors.resumeLink && touched.resumeLink
                        ? "text-red-400"
                        : "text-slate-400"
                    }
                  />
                  <input
                    type="url"
                    name="resumeLink"
                    value={formData.resumeLink}
                    onChange={handleChange}
                    onBlur={() => handleBlur("resumeLink")}
                    placeholder="https://drive.google.com/your-resume"
                    className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                {errors.resumeLink && touched.resumeLink && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.resumeLink}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Cover Note <span className="text-red-500">*</span>
                </label>
                <div
                  className={`rounded-lg border px-4 py-3 transition ${
                    errors.coverNote && touched.coverNote
                      ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                      : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FileText
                      size={17}
                      className={`mt-0.5 shrink-0 ${
                        errors.coverNote && touched.coverNote
                          ? "text-red-400"
                          : "text-slate-400"
                      }`}
                    />
                    <textarea
                      name="coverNote"
                      value={formData.coverNote}
                      onChange={handleChange}
                      onBlur={() => handleBlur("coverNote")}
                      rows={4}
                      placeholder="Tell us why you're a great fit for this role..."
                      className="w-full resize-none bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  {errors.coverNote && touched.coverNote ? (
                    <p className="text-xs text-red-500">
                      {errors.coverNote}
                    </p>
                  ) : (
                    <span />
                  )}
                  <span
                    className={`ml-auto text-xs ${
                      formData.coverNote.length > 1000
                        ? "text-red-500"
                        : "text-slate-400"
                    }`}
                  >
                    {formData.coverNote.length} / 1000
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={submitting}
                  className="flex-1 rounded-lg border border-slate-200 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Clear
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}