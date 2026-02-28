import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Globe,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#202430] text-gray-300">
      {/* Main container */}
      <div
        className="
          mx-auto max-w-[1440px]
          px-4 py-16
          md:px-[124px]
        "
      >
        {/* Top grid */}
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600">
                <span className="text-sm font-bold text-white">Q</span>
              </div>
              <span className="text-lg font-semibold text-white">
                QuickHire
              </span>
            </div>

            <p className="max-w-xs text-sm leading-relaxed text-gray-400">
              Great platform for the job seeker that passionate about
              startups. Find your dream job easier.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              About
            </h4>
            <ul className="space-y-3 text-sm">
              <li>Companies</li>
              <li>Pricing</li>
              <li>Terms</li>
              <li>Advice</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              Resources
            </h4>
            <ul className="space-y-3 text-sm">
              <li>Help Docs</li>
              <li>Guide</li>
              <li>Updates</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white">
              Get job notifications
            </h4>
            <p className="mb-4 text-sm text-gray-400">
              The latest job news, articles, sent to your inbox weekly.
            </p>

            <div className="flex w-full max-w-sm overflow-hidden rounded-md bg-white">
              <input
                type="email"
                placeholder="Email Address"
                className="
                  w-full px-4 py-3
                  text-sm text-gray-800
                  outline-none
                "
              />
              <button
                className="
                  bg-indigo-600 px-5 py-3
                  text-sm font-medium text-white
                  hover:bg-indigo-700
                  transition
                "
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px w-full bg-white/10" />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-sm text-gray-400">
            © 2021 QuickHire. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {[Facebook, Instagram, Globe, Linkedin, Twitter].map(
              (Icon, i) => (
                <button
                  key={i}
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-full bg-white/10
                    text-gray-300
                    hover:bg-indigo-600 hover:text-white
                    transition
                  "
                >
                  <Icon className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;