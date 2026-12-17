import React, { useState } from "react";

function ImagePlaceholderIcon({ className = "w-4 h-4 text-gray-500" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

export default function WebsiteOnboardingView({ onSkipToDashboard }) {
  const [selectedColor, setSelectedColor] = useState("Purple");
  const [selectedFont, setSelectedFont] = useState("Geist");

  const colors = [
    { name: "Purple", hex: "#5B3DF5" },
    { name: "Charcoal", hex: "#141416" },
    { name: "Orange", hex: "#F97316" },
    { name: "Red", hex: "#DC2626" },
  ];

  const fonts = ["Geist", "Figtree", "DM Sans", "Urbanist"];

  return (
    <div className="w-full min-h-full bg-[#FAFAFA] py-6 px-8 flex flex-col items-center select-none overflow-y-auto">
      {/* Top Heading */}
      <div className="text-center mb-6">
        <h1 className="text-[24px] font-bold text-gray-900 tracking-tight mb-1">
          Here's your website
        </h1>
        <p className="text-[12.5px] text-gray-500">
          Preview and customize the look — you can always change this later.
        </p>
      </div>

      {/* Main 2-Column Content */}
      <div className="w-full max-w-[1180px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Browser Preview + Action Buttons */}
        <div className="lg:col-span-8 flex flex-col">
          {/* Browser Frame */}
          <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-hidden">
            {/* Browser Top Bar */}
            <div className="bg-[#F5F4F0] px-4 py-2.5 flex items-center gap-3 border-b border-gray-200/70">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              </div>
              <div className="bg-white rounded-md px-3 py-1 text-[10.5px] text-gray-600 border border-gray-200/80 w-40">
                creators.app/aanya
              </div>
            </div>

            {/* Website Navbar */}
            <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-4 text-[11px] font-medium">
                <span className="text-gray-900 border-b-2 border-gray-900 pb-0.5">
                  Home
                </span>
                <span className="text-gray-500">Exclusive</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="px-3 py-1 rounded-md border border-gray-200 text-[10.5px] font-semibold text-gray-800"
                >
                  Log in
                </button>
                <button
                  type="button"
                  className="px-3 py-1 rounded-md bg-[#5B3DF5] text-white text-[10.5px] font-semibold"
                >
                  Join
                </button>
                <span className="text-gray-400 text-xs ml-1">↗</span>
              </div>
            </div>

            {/* Website Body (3 columns) */}
            <div className="p-5 grid grid-cols-12 gap-4 bg-white">
              {/* Left Profile Column */}
              <div className="col-span-4 flex flex-col items-center">
                {/* Empty Cover Image Placeholder */}
                <div className="w-full h-36 rounded-xl bg-[#D5D3CC] flex items-center justify-center mb-[-22px]">
                  <ImagePlaceholderIcon className="w-5 h-5 text-gray-500/70" />
                </div>

                {/* Empty Avatar Placeholder with Purple Ring */}
                <div className="w-12 h-12 rounded-full ring-2 ring-[#5B3DF5] ring-offset-2 ring-offset-white bg-[#E5E3DC] flex items-center justify-center z-10 mb-2">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>

                <div className="flex items-center gap-1 text-[12px] font-bold text-gray-900 mb-1">
                  Maya Chen
                  <span className="w-3.5 h-3.5 rounded-full bg-[#5B3DF5] text-white text-[8px] inline-flex items-center justify-center">
                    ✓
                  </span>
                </div>

                <p className="text-[9.5px] text-gray-500 text-center leading-relaxed mb-3">
                  Yoga teacher & wellness coach · Slow living advocate. Sharing
                  what's helping me build a life that feels good — one morning
                  at a time.{" "}
                  <span className="font-semibold text-gray-800">see more</span>
                </p>

                <div className="flex items-center gap-1.5 w-full mb-5">
                  <button
                    type="button"
                    className="flex-1 py-1.5 rounded-md bg-[#5B3DF5] text-white text-[10px] font-semibold"
                  >
                    Send inquiry
                  </button>
                  <button
                    type="button"
                    className="px-2.5 py-1.5 rounded-md border border-gray-200 text-[10px] font-semibold text-gray-800"
                  >
                    Connect ⌄
                  </button>
                </div>

                {/* Highlights */}
                <div className="w-full text-left">
                  <div className="text-[10px] font-bold text-gray-900 mb-2">
                    Highlights
                  </div>
                  <div className="flex items-center gap-2 overflow-hidden">
                    {["Yoga", "Retreat", "Studio", "Q&A", "Travel"].map(
                      (label) => (
                        <div
                          key={label}
                          className="flex flex-col items-center shrink-0"
                        >
                          <div className="w-9 h-9 rounded-full bg-[#F5F4F0] border border-gray-200 flex items-center justify-center mb-1">
                            <ImagePlaceholderIcon className="w-3 h-3 text-gray-400" />
                          </div>
                          <span className="text-[8.5px] text-gray-500">
                            {label}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Middle Feed Column */}
              <div className="col-span-5">
                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#17181A] text-white text-[9.5px] font-semibold">
                    All
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[9.5px] font-medium">
                    Members Only
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[9.5px] font-medium">
                    Public
                  </span>
                </div>

                <div className="text-[10px] font-bold text-gray-900 mb-1">
                  Recent
                </div>
                <div className="text-[8.5px] text-gray-400 mb-1.5">
                  📍 Pinned · 7h ago
                </div>

                {/* Bento Empty Image Placeholders */}
                <div className="grid grid-cols-12 gap-1.5 h-28 mb-2.5">
                  <div className="col-span-7 bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                    <ImagePlaceholderIcon className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="col-span-5 grid grid-rows-2 gap-1.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                        <ImagePlaceholderIcon className="w-3 h-3 text-gray-500" />
                      </div>
                      <div className="bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                        <ImagePlaceholderIcon className="w-3 h-3 text-gray-500" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                        <ImagePlaceholderIcon className="w-3 h-3 text-gray-500" />
                      </div>
                      <div className="bg-[#4A4A4A] rounded-lg flex items-center justify-center text-white text-[11px] font-bold">
                        +3
                      </div>
                    </div>
                  </div>
                </div>

                {/* Text Post with Highlight */}
                <div className="border border-amber-300/80 rounded-md p-1.5 mb-2 bg-white">
                  <div className="bg-amber-100 text-amber-950 text-[8.5px] font-semibold px-1 py-0.5 inline-block mb-1">
                    Sunday context: Is that a $1m studio or a tiny space
                  </div>
                  <div className="text-[8px] text-gray-400 mb-1">27h ago</div>
                  <p className="text-[9px] text-gray-700 leading-snug">
                    Three things I wish someone told me before my first year of
                    teaching yoga: your body will not look like your student's
                    bodies, rest is a practice not a reward, and 10x...{" "}
                    <span className="font-semibold text-gray-900">see more</span>
                  </p>
                </div>

                <div className="text-[8px] text-gray-400 mb-1">5h ago</div>

                {/* Second Bento Placeholder Grid */}
                <div className="grid grid-cols-12 gap-1.5 h-28 mb-1.5">
                  <div className="col-span-7 bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                    <ImagePlaceholderIcon className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="col-span-5 grid grid-rows-2 gap-1.5">
                    <div className="bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                      <ImagePlaceholderIcon className="w-3 h-3 text-gray-500" />
                    </div>
                    <div className="bg-[#D5D3CC] rounded-lg flex items-center justify-center">
                      <ImagePlaceholderIcon className="w-3 h-3 text-gray-500" />
                    </div>
                  </div>
                </div>
                <div className="text-[9px] text-gray-600 mb-1">Studio shoot</div>
                <div className="text-[8px] text-gray-400">15h ago</div>
              </div>

              {/* Right Widgets Column */}
              <div className="col-span-3 space-y-3">
                {/* Dark Purple Event Card */}
                <div className="bg-gradient-to-br from-[#2E1A87] via-[#4B2CE4] to-[#1D114F] text-white rounded-xl p-3">
                  <div className="inline-block px-1.5 py-0.5 rounded bg-white/15 text-[7.5px] font-bold tracking-wider uppercase mb-2">
                    UPCOMING EVENT
                  </div>
                  <div className="text-[10px] font-bold leading-snug mb-1">
                    Live Q&A: Building a Slow Morning Routine
                  </div>
                  <div className="text-[8px] text-white/75 mb-2">
                    Thu · 7:00 PM
                  </div>
                  <button
                    type="button"
                    className="bg-white text-gray-900 text-[8.5px] font-bold px-2.5 py-1 rounded-md"
                  >
                    Get Premium
                  </button>
                </div>

                {/* Subscriptions */}
                <div>
                  <div className="flex items-center justify-between text-[9.5px] font-bold text-gray-900 mb-1.5">
                    <span>Subscriptions</span>
                    <span className="text-[8.5px] font-medium text-gray-500">
                      View all ›
                    </span>
                  </div>

                  <div className="bg-[#F5F4F0] rounded-xl p-2.5 mb-2">
                    <div className="text-[9.5px] font-bold text-gray-900">
                      Community
                    </div>
                    <div className="text-[10px] font-bold text-gray-900">
                      ₹199 <span className="text-[8px] font-normal">/mo</span>
                    </div>
                    <div className="text-[7.5px] text-gray-400 mb-2">
                      Cancel anytime · 6 slots left
                    </div>
                    <button
                      type="button"
                      className="w-full py-1 rounded-md bg-[#5B3DF5] text-white text-[9px] font-semibold"
                    >
                      Subscribe
                    </button>
                  </div>

                  <div className="bg-[#F5F4F0] rounded-xl p-2.5">
                    <div className="text-[9.5px] font-bold text-gray-900">
                      Inner Circle
                    </div>
                    <div className="text-[10px] font-bold text-gray-900">
                      ₹599 <span className="text-[8px] font-normal">/mo</span>
                    </div>
                    <div className="text-[7.5px] text-gray-400 mb-2">
                      Everything + 1:1 access
                    </div>
                    <button
                      type="button"
                      className="w-full py-1 rounded-md bg-[#5B3DF5] text-white text-[9px] font-semibold"
                    >
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Buttons */}
          <div className="flex items-center gap-3 mt-5">
            <button
              type="button"
              onClick={() => {
                // Continue on website does nothing per request
              }}
              className="px-5 h-11 rounded-lg bg-[#5B3DF5] hover:bg-[#4b30d8] text-white text-[12.5px] font-semibold cursor-pointer transition-colors"
            >
              Complete Building the Website
            </button>
            <button
              type="button"
              onClick={onSkipToDashboard}
              className="px-5 h-11 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 text-[12.5px] font-semibold cursor-pointer transition-colors"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>

        {/* Right: Customization Panel */}
        <div className="lg:col-span-4 space-y-4">
          {/* Make it yours card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <h2 className="text-[16px] font-bold text-gray-900 mb-1">
              Make it yours
            </h2>
            <p className="text-[12px] text-gray-500 mb-5">
              Pick a look for your site. You can change this anytime.
            </p>

            {/* Color Picker */}
            <div className="mb-5">
              <div className="text-[11.5px] font-semibold text-gray-700 mb-2.5">
                Color
              </div>
              <div className="flex items-center gap-4">
                {colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer"
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center ${
                          active
                            ? "ring-2 ring-offset-2 ring-[#5B3DF5]"
                            : ""
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                      <span
                        className={`text-[10.5px] ${
                          active
                            ? "font-semibold text-gray-900"
                            : "text-gray-500"
                        }`}
                      >
                        {c.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Font Picker */}
            <div>
              <div className="text-[11.5px] font-semibold text-gray-700 mb-2.5">
                Font
              </div>
              <div className="space-y-2">
                {fonts.map((font) => {
                  const active = selectedFont === font;
                  return (
                    <button
                      key={font}
                      type="button"
                      onClick={() => setSelectedFont(font)}
                      className={`w-full h-10 px-3.5 rounded-lg flex items-center gap-3 text-[12.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-white border border-gray-900 text-gray-900 font-semibold"
                          : "bg-[#F5F4F0] border border-transparent text-gray-800 hover:bg-[#ECEAE4]"
                      }`}
                    >
                      <span className="text-[13px] font-bold">Aa</span>
                      <span>{font}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Feature bullets card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-3 text-[12.5px] font-medium text-gray-800">
              <ImagePlaceholderIcon className="w-4 h-4 text-gray-500 shrink-0" />
              <span>Post exclusive content for your subscribers</span>
            </div>

            <div className="flex items-center gap-3 text-[12.5px] font-medium text-gray-800">
              <svg
                className="w-4 h-4 text-gray-500 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
              <span>Sell memberships & one-off unlocks</span>
            </div>

            <div className="flex items-center gap-3 text-[12.5px] font-medium text-gray-800">
              <svg
                className="w-4 h-4 text-gray-500 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"
                />
              </svg>
              <span>Replace every other bio link with this one</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}