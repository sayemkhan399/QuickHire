import { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  LogOut,
  PlusCircle,
  List,
  ChevronDown,
  Briefcase,
  Building2,
  ShieldCheck,
  User,
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../AuthContext";

function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
}

function DropdownMenu({ trigger, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen((p) => !p)}>{trigger(open)}</div>
      {open && (
        <div
          className="absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl border border-slate-100 bg-white py-1.5 shadow-xl"
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
}

function DropdownItem({ to, onClick, icon: Icon, label, danger }) {
  const base =
    "flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition rounded-xl mx-1.5";
  const color = danger
    ? "text-red-500 hover:bg-red-50"
    : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600";

  if (to) {
    return (
      <Link to={to} className={`${base} ${color}`}>
        {Icon && <Icon size={16} className="shrink-0" />}
        {label}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`w-full ${base} ${color}`}>
      {Icon && <Icon size={16} className="shrink-0" />}
      {label}
    </button>
  );
}

function DropdownDivider() {
  return <div className="my-1.5 h-px bg-slate-100 mx-4" />;
}

export default function Header() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) =>
    `flex items-center gap-1.5 text-sm font-medium transition ${
      isActive(path)
        ? "text-indigo-600"
        : "text-gray-600 hover:text-indigo-600"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex items-center justify-between h-16 px-4 md:h-[72px] md:px-[124px] max-w-[1440px]">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 shadow-sm">
              <span className="text-sm font-bold text-white">Q</span>
            </div>
            <span className="text-lg font-semibold text-gray-900">
              QuickHire
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {admin ? (
              <>
                <Link
                  to="/admin/add-job"
                  className={`${navLinkClass(
                    "/admin/add-job"
                  )} rounded-lg px-3 py-2 hover:bg-indigo-50`}
                >
                  <PlusCircle size={16} /> Add Job
                </Link>
                <Link
                  to="/admin/job-list"
                  className={`${navLinkClass(
                    "/admin/job-list"
                  )} rounded-lg px-3 py-2 hover:bg-indigo-50`}
                >
                  <List size={16} /> Job List
                </Link>
              </>
            ) : (
              <>
                <DropdownMenu
                  trigger={(open) => (
                    <button
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-indigo-50 ${
                        open
                          ? "text-indigo-600 bg-indigo-50"
                          : "text-gray-600 hover:text-indigo-600"
                      }`}
                    >
                      <Briefcase size={15} />
                      Find Jobs
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                >
                  <DropdownItem
                    to="/"
                    icon={Briefcase}
                    label="All Jobs"
                  />
                  <DropdownItem
                    to="/jobs/remote"
                    icon={Briefcase}
                    label="Remote Jobs"
                  />
                  <DropdownItem
                    to="/jobs/fulltime"
                    icon={Briefcase}
                    label="Full-Time Jobs"
                  />
                </DropdownMenu>

                <DropdownMenu
                  trigger={(open) => (
                    <button
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-indigo-50 ${
                        open
                          ? "text-indigo-600 bg-indigo-50"
                          : "text-gray-600 hover:text-indigo-600"
                      }`}
                    >
                      <Building2 size={15} />
                      Companies
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                >
                  <DropdownItem
                    to="/companies"
                    icon={Building2}
                    label="All Companies"
                  />
                  <DropdownItem
                    to="/companies/featured"
                    icon={Building2}
                    label="Featured Companies"
                  />
                </DropdownMenu>
              </>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {admin ? (
              <DropdownMenu
                trigger={(open) => (
                  <button
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-sm font-medium transition ${
                      open
                        ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50"
                    }`}
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-white">
                      <ShieldCheck size={14} />
                    </div>
                    <span className="max-w-[120px] truncate">
                      {admin.email}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              >
                <div className="px-4 py-2.5">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                    Signed in as
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-700 truncate">
                    {admin.email}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-600">
                    <ShieldCheck size={10} /> Admin
                  </span>
                </div>
                <DropdownItem
                  onClick={handleLogout}
                  icon={LogOut}
                  label="Logout"
                  danger
                />
              </DropdownMenu>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition shadow-sm"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden rounded-lg p-2 text-gray-600 hover:bg-slate-100 transition"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <Link
                to="/"
                className="flex items-center gap-2"
                onClick={() => setMobileOpen(false)}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600">
                  <span className="text-xs font-bold text-white">Q</span>
                </div>
                <span className="text-base font-semibold text-gray-900">
                  QuickHire
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 transition"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
              {admin ? (
                <>
                  <div className="mb-4 flex items-center gap-3 rounded-xl bg-indigo-50 px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                      <ShieldCheck size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-indigo-700">
                        {admin.email}
                      </p>
                      <p className="text-xs text-indigo-400 font-medium">
                        Administrator
                      </p>
                    </div>
                  </div>

                  <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Admin Panel
                  </p>
                  <Link
                    to="/admin/add-job"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive("/admin/add-job")
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    <PlusCircle size={17} /> Add New Job
                  </Link>
                  <Link
                    to="/admin/job-list"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive("/admin/job-list")
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    <List size={17} /> Job List
                  </Link>
                </>
              ) : (
                <>
                  <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Browse
                  </p>
                  <Link
                    to="/"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive("/")
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    <Briefcase size={17} /> All Jobs
                  </Link>
                  <Link
                    to="/companies"
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive("/companies")
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                    }`}
                  >
                    <Building2 size={17} /> Browse Companies
                  </Link>
                </>
              )}
            </div>

            <div className="border-t border-slate-100 px-4 py-4 space-y-2">
              {admin ? (
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 py-3 text-sm font-semibold text-red-500 hover:bg-red-100 transition"
                >
                  <LogOut size={16} /> Logout
                </button>
              ) : (
                <div className="flex gap-2">
                  <Link
                    to="/login"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
                  >
                    <User size={15} /> Login
                  </Link>
                  <Link
                    to="/register"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700 transition"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}