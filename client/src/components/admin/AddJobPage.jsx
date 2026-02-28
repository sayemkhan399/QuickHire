import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Briefcase,
  Building2,
  MapPin,
  Tag,
  DollarSign,
  Clock,
  Link,
  AlignLeft,
  Plus,
  Trash2,
  Loader2,
  CheckCircle,
  ChevronDown,
} from "lucide-react";

// ── Constants ──────────────────────────────────────────────────
const CATEGORIES = ["Engineering", "Design", "Marketing", "Management", "Finance"];
const JOB_TYPES  = ["Full-Time", "Part-Time", "Remote", "Contract", "Internship"];
const TAG_OPTIONS = ["Developer", "Design", "Marketing", "Management", "Engineering", "Finance"];

const initialForm = {
  title:            "",
  company:          "",
  location:         "",
  category:         "",
  type:             "",
  salary:           "",
  experience:       "",
  logo:             "",
  description:      "",
  responsibilities: [""],
  requirements:     [""],
  benefits:         [""],
  tags:             [],
};

// ── Reusable Components ────────────────────────────────────────

function FieldWrapper({ label, required, children, error }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

function InputField({ icon: Icon, error, touched, ...props }) {
  const hasError = error && touched;
  return (
    <div className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition ${
      hasError
        ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
        : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
    }`}>
      {Icon && (
        <Icon size={17} className={hasError ? "text-red-400 shrink-0" : "text-slate-400 shrink-0"} />
      )}
      <input
        {...props}
        className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
      />
    </div>
  );
}

function SelectField({ icon: Icon, error, touched, children, ...props }) {
  const hasError = error && touched;
  return (
    <div className={`flex items-center gap-3 rounded-lg border px-4 py-3 transition ${
      hasError
        ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
        : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
    }`}>
      {Icon && (
        <Icon size={17} className={hasError ? "text-red-400 shrink-0" : "text-slate-400 shrink-0"} />
      )}
      <select
        {...props}
        className="w-full bg-transparent text-sm text-slate-700 focus:outline-none appearance-none cursor-pointer"
      >
        {children}
      </select>
      <ChevronDown size={15} className="text-slate-400 shrink-0 pointer-events-none" />
    </div>
  );
}

function ArrayField({ label, values, onChange, onAdd, onRemove, placeholder, error, touched }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-sm font-semibold text-slate-700">
          {label} <span className="text-red-500">*</span>
        </label>
        <button
          type="button"
          onClick={onAdd}
          className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition"
        >
          <Plus size={13} /> Add
        </button>
      </div>
      <div className="space-y-2.5">
        {values.map((val, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition">
              <span className="text-xs font-bold text-slate-300 shrink-0">{i + 1}</span>
              <input
                type="text"
                value={val}
                onChange={(e) => onChange(i, e.target.value)}
                placeholder={`${placeholder} ${i + 1}`}
                className="w-full bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            {values.length > 1 && (
              <button
                type="button"
                onClick={() => onRemove(i)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-400 hover:bg-red-100 transition"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
      {error && touched && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

// ── Validation ─────────────────────────────────────────────────
function validateForm(data) {
  const errors = {};
  if (!data.title.trim())       errors.title       = "Job title is required.";
  if (!data.company.trim())     errors.company     = "Company name is required.";
  if (!data.location.trim())    errors.location    = "Location is required.";
  if (!data.category)           errors.category    = "Category is required.";
  if (!data.type)               errors.type        = "Job type is required.";
  if (!data.salary.trim())      errors.salary      = "Salary range is required.";
  if (!data.experience.trim())  errors.experience  = "Experience is required.";
  if (!data.description.trim()) errors.description = "Description is required.";
  if (!data.logo.trim()) {
    errors.logo = "Logo URL is required.";
  } else {
    try {
      const url = new URL(data.logo.trim());
      if (!["http:", "https:"].includes(url.protocol))
        errors.logo = "URL must start with http:// or https://";
    } catch {
      errors.logo = "Please enter a valid URL.";
    }
  }
  if (data.responsibilities.some((r) => !r.trim()))
    errors.responsibilities = "All responsibility fields must be filled.";
  if (data.requirements.some((r) => !r.trim()))
    errors.requirements = "All requirement fields must be filled.";
  if (data.benefits.some((b) => !b.trim()))
    errors.benefits = "All benefit fields must be filled.";
  if (data.tags.length === 0)
    errors.tags = "Select at least one tag.";
  return errors;
}

// ── Main Component ─────────────────────────────────────────────
export default function AddJobPage() {
  const navigate = useNavigate();

  const [formData,    setFormData]    = useState(initialForm);
  const [errors,      setErrors]      = useState({});
  const [touched,     setTouched]     = useState({});
  const [submitting,  setSubmitting]  = useState(false);
  const [serverError, setServerError] = useState("");
  const [success,     setSuccess]     = useState(false);

  // ── Scalar field change ──
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    const updated = { ...formData, [name]: value };
    const fieldErrors = validateForm(updated);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
  };

  // ── Array field handlers ──
  const handleArrayChange = (field, index, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, [field]: updated }));
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleArrayAdd = (field) => {
    setFormData((prev) => ({ ...prev, [field]: [...prev[field], ""] }));
  };

  const handleArrayRemove = (field, index) => {
    const updated = formData[field].filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, [field]: updated }));
  };

  // ── Tag toggle ──
  const toggleTag = (tag) => {
    setTouched((prev) => ({ ...prev, tags: true }));
    setFormData((prev) => {
      const tags = prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag];
      const fieldErrors = validateForm({ ...prev, tags });
      setErrors((e) => ({ ...e, tags: fieldErrors.tags }));
      return { ...prev, tags };
    });
  };

  // ── Submit ──
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Touch all fields
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }), {}
    );
    setTouched(allTouched);

    const allErrors = validateForm(formData);
    setErrors(allErrors);
    if (Object.keys(allErrors).length > 0) return;

    try {
      setSubmitting(true);
      setServerError("");

      const payload = {
        ...formData,
        title:            formData.title.trim(),
        company:          formData.company.trim(),
        location:         formData.location.trim(),
        salary:           formData.salary.trim(),
        experience:       formData.experience.trim(),
        logo:             formData.logo.trim(),
        description:      formData.description.trim(),
        responsibilities: formData.responsibilities.map((r) => r.trim()),
        requirements:     formData.requirements.map((r) => r.trim()),
        benefits:         formData.benefits.map((b) => b.trim()),
        created_at:       new Date().toISOString().split("T")[0], // "YYYY-MM-DD"
      };

      await axios.post("http://localhost:5002/jobs", payload);
      setSuccess(true);
    } catch (err) {
      console.error("Add job error:", err);
      setServerError(
        err.response?.data?.message || "Failed to add job. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ── Reset ──
  const handleReset = () => {
    setFormData(initialForm);
    setErrors({});
    setTouched({});
    setSuccess(false);
    setServerError("");
  };

  // ── Success Screen ──
  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-100 shadow-sm p-10 text-center">
          <CheckCircle className="mx-auto mb-4 text-indigo-600" size={56} />
          <h2 className="text-2xl font-extrabold text-slate-800">Job Posted!</h2>
          <p className="mt-2 text-sm text-slate-400">
            <span className="font-semibold text-slate-700">{formData.title}</span> at{" "}
            <span className="font-semibold text-slate-700">{formData.company}</span> has
            been posted successfully.
          </p>
          <div className="mt-6 flex gap-3">
            <button
              onClick={handleReset}
              className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              Add Another
            </button>
            <button
              onClick={() => navigate("/admin/job-list")}
              className="flex-1 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
            >
              View Job List
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Form ──
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="mx-auto max-w-3xl">

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-slate-800">Post a New Job</h1>
          <p className="mt-1 text-sm text-slate-400">
            Fill in all the details below to publish a new job listing.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">

          {/* Server Error */}
          {serverError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          {/* ── Section: Basic Info ── */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-5">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
              Basic Information
            </h2>

            {/* Title + Company */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FieldWrapper label="Job Title" required error={errors.title} >
                <InputField
                  icon={Briefcase}
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                  error={errors.title}
                  touched={touched.title}
                />
                {errors.title && touched.title && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.title}</p>
                )}
              </FieldWrapper>

              <FieldWrapper label="Company" required>
                <InputField
                  icon={Building2}
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Netlify"
                  error={errors.company}
                  touched={touched.company}
                />
                {errors.company && touched.company && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.company}</p>
                )}
              </FieldWrapper>
            </div>

            {/* Location + Logo */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FieldWrapper label="Location" required>
                <InputField
                  icon={MapPin}
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Berlin, Germany"
                  error={errors.location}
                  touched={touched.location}
                />
                {errors.location && touched.location && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.location}</p>
                )}
              </FieldWrapper>

              <FieldWrapper label="Logo URL" required>
                <InputField
                  icon={Link}
                  name="logo"
                  value={formData.logo}
                  onChange={handleChange}
                  placeholder="https://logo.clearbit.com/company.com"
                  error={errors.logo}
                  touched={touched.logo}
                />
                {errors.logo && touched.logo && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.logo}</p>
                )}
              </FieldWrapper>
            </div>

            {/* Category + Type */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FieldWrapper label="Category" required>
                <SelectField
                  icon={Tag}
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  error={errors.category}
                  touched={touched.category}
                >
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </SelectField>
                {errors.category && touched.category && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.category}</p>
                )}
              </FieldWrapper>

              <FieldWrapper label="Job Type" required>
                <SelectField
                  icon={Briefcase}
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  error={errors.type}
                  touched={touched.type}
                >
                  <option value="">Select type</option>
                  {JOB_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </SelectField>
                {errors.type && touched.type && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.type}</p>
                )}
              </FieldWrapper>
            </div>

            {/* Salary + Experience */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FieldWrapper label="Salary Range" required>
                <InputField
                  icon={DollarSign}
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="e.g. $2100 - $3700"
                  error={errors.salary}
                  touched={touched.salary}
                />
                {errors.salary && touched.salary && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.salary}</p>
                )}
              </FieldWrapper>

              <FieldWrapper label="Experience" required>
                <InputField
                  icon={Clock}
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 2-4 Years"
                  error={errors.experience}
                  touched={touched.experience}
                />
                {errors.experience && touched.experience && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.experience}</p>
                )}
              </FieldWrapper>
            </div>
          </div>

          {/* ── Section: Description ── */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-5">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
              Job Description
            </h2>

            <FieldWrapper label="Description" required>
              <div className={`rounded-lg border px-4 py-3 transition ${
                errors.description && touched.description
                  ? "border-red-400 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                  : "border-slate-200 bg-white focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
              }`}>
                <div className="flex items-start gap-3">
                  <AlignLeft
                    size={17}
                    className={`mt-0.5 shrink-0 ${
                      errors.description && touched.description
                        ? "text-red-400"
                        : "text-slate-400"
                    }`}
                  />
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    onBlur={() => setTouched((p) => ({ ...p, description: true }))}
                    rows={4}
                    placeholder="Describe the role, team and what makes this opportunity exciting..."
                    className="w-full resize-none bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>
              {errors.description && touched.description && (
                <p className="mt-1.5 text-xs text-red-500">{errors.description}</p>
              )}
            </FieldWrapper>
          </div>

          {/* ── Section: Arrays ── */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-7">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
              Details
            </h2>

            <ArrayField
              label="Responsibilities"
              values={formData.responsibilities}
              onChange={(i, v) => handleArrayChange("responsibilities", i, v)}
              onAdd={() => handleArrayAdd("responsibilities")}
              onRemove={(i) => handleArrayRemove("responsibilities", i)}
              placeholder="Responsibility"
              error={errors.responsibilities}
              touched={touched.responsibilities}
            />

            <ArrayField
              label="Requirements"
              values={formData.requirements}
              onChange={(i, v) => handleArrayChange("requirements", i, v)}
              onAdd={() => handleArrayAdd("requirements")}
              onRemove={(i) => handleArrayRemove("requirements", i)}
              placeholder="Requirement"
              error={errors.requirements}
              touched={touched.requirements}
            />

            <ArrayField
              label="Benefits"
              values={formData.benefits}
              onChange={(i, v) => handleArrayChange("benefits", i, v)}
              onAdd={() => handleArrayAdd("benefits")}
              onRemove={(i) => handleArrayRemove("benefits", i)}
              placeholder="Benefit"
              error={errors.benefits}
              touched={touched.benefits}
            />
          </div>

          {/* ── Section: Tags ── */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2 mb-4">
              <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
              Tags
            </h2>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((tag) => {
                const selected = formData.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition ${
                      selected
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "bg-white border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            {errors.tags && touched.tags && (
              <p className="mt-2 text-xs text-red-500">{errors.tags}</p>
            )}
          </div>

          {/* ── Action Buttons ── */}
          <div className="flex items-center gap-4 pb-6">
            <button
              type="button"
              onClick={handleReset}
              disabled={submitting}
              className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Posting Job...
                </>
              ) : (
                "Post Job"
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}