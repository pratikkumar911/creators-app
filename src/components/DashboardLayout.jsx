import React from "react";

const ICONS = {
  home: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1v-9.5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 21v-6h6v6" />
    </svg>
  ),
  bookings: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path strokeLinecap="round" d="M16 2v4M8 2v4M3 9h18" />
      <path strokeLinecap="round" d="M8 13h2M14 13h2M8 17h2M14 17h2" />
    </svg>
  ),
  messages: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
      <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  analytics: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h16M6 20v-6M11 20V9M16 20V4" />
    </svg>
  ),
  brands: (
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </svg>
  ),
  dm: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  ),
  posts: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="12" r="2" />
      <path strokeLinecap="round" d="M13 10h4M13 14h4" />
    </svg>
  ),
  wallet: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7H5a2 2 0 01-2-2 2 2 0 012-2h13v4" />
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path strokeLinecap="round" d="M16 13.5h2" />
    </svg>
  ),
  learn: (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 5.5A2.5 2.5 0 014.5 3H11v18H4.5A2.5 2.5 0 012 18.5v-13zM22 5.5A2.5 2.5 0 0019.5 3H13v18h6.5a2.5 2.5 0 002.5-2.5v-13z" />
    </svg>
  ),
};

const NAV_SECTIONS = [
  {
    title: "OVERVIEW",
    items: [
      { id: "home", label: "Home", icon: "home" },
      { id: "bookings", label: "Bookings", icon: "bookings" },
      { id: "messages", label: "Messages", icon: "messages" },
      { id: "analytics", label: "Analytics", icon: "analytics" },
    ],
  },
  {
    title: "MAIN",
    items: [
      { id: "brands", label: "Brands & Work", icon: "brands", badge: 3 },
      { id: "dm", label: "DM Automation", icon: "dm" },
      { id: "posts", label: "Scheduling Posts", icon: "posts" },
    ],
  },
  {
    title: "MORE",
    items: [
      { id: "wallet", label: "Wallet & Earnings", icon: "wallet" },
      { id: "learn", label: "Learn & Earn", icon: "learn" },
    ],
  },
];

export default function DashboardLayout({
  activeNav = "bookings",
  onNavigate,
  onBackToLogin,
  children,
}) {
  return (
    <div className="h-full w-full overflow-hidden bg-white flex font-['Geist',sans-serif] text-gray-900 select-text">
      {/* Sidebar */}
      <aside className="w-52 h-full border-r border-gray-200/80 bg-[#F8F8F7] flex flex-col justify-between p-3 shrink-0 select-none overflow-y-auto">
        <div>
          {/* Logo */}
          <button
            type="button"
            onClick={() => onBackToLogin?.()}
            className="flex items-center gap-2 px-2 py-1.5 mb-2 cursor-pointer"
          >
            <div className="w-4 h-4 rounded bg-black text-white flex items-center justify-center text-[10px] font-bold leading-none">
              C
            </div>
            <span className="font-semibold text-[12px] text-gray-900">
              Creators.app
            </span>
          </button>

          {/* Website pill */}
          <div className="px-1 mb-4">
            <div className="text-[9px] font-medium tracking-wider text-gray-400 uppercase mb-1.5">
              YOUR WEBSITE
            </div>
            <button
              type="button"
              className="w-full bg-white border border-gray-200 rounded-xl px-2.5 py-2 flex items-center justify-between hover:border-gray-300 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#222222] text-white text-[9px] font-semibold flex items-center justify-center leading-none">
                  AK
                </div>
                <span className="text-[11px] font-medium text-gray-800 truncate">
                  creators.app/aanya
                </span>
              </div>
              <span className="text-gray-500 text-xs">›</span>
            </button>
          </div>

          {/* Nav Sections */}
          <div className="space-y-4">
            {NAV_SECTIONS.map((section) => (
              <div key={section.title}>
                <div className="text-[9px] font-medium tracking-wider text-gray-400 uppercase px-2 mb-1">
                  {section.title}
                </div>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const active = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate?.(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[11.5px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[#ECECE8] text-gray-900"
                            : "text-gray-700 hover:bg-gray-200/50"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={
                              active ? "text-gray-800" : "text-gray-500"
                            }
                          >
                            {ICONS[item.icon]}
                          </span>
                          {item.label}
                        </span>

                        {/* Centered red badge */}
                        {item.badge && (
                          <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#E5484D] text-white text-[10px] font-semibold leading-none shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Footer Card */}
        <div className="bg-white border border-gray-200 rounded-xl px-2.5 py-2 flex items-center justify-between gap-2 mt-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#222222] text-white text-[11px] font-semibold flex items-center justify-center shrink-0 leading-none">
              KD
            </div>
            <div className="min-w-0">
              <div className="text-[12px] font-semibold text-gray-900 leading-tight truncate">
                Karina Dang
              </div>
              <div className="text-[9.5px] text-gray-400 truncate mt-0.5 max-w-[100px]">
                karinadang.design@gmail.com
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center text-gray-500 shrink-0 -space-y-0.5">
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 15l-6-6-6 6" />
            </svg>
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </aside>

      {/* Main Scrollable Content */}
      <main className="flex-1 h-full min-h-0 overflow-y-auto bg-white relative flex flex-col">
        <div className="flex-1 w-full pb-20">{children}</div>

        {/* Floating Bottom Booking Page Pill */}
        <div className="fixed bottom-4 right-6 z-30 bg-white border border-gray-200 shadow-lg rounded-full px-3.5 py-1.5 flex items-center gap-3 text-xs select-none">
          <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-black">
            <svg
              className="w-3.5 h-3.5 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="text-[9px] text-gray-400">Your booking page</div>
            <div className="text-[11px] font-semibold text-gray-900">
              creator.link/aisha
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText("creator.link/aisha")}
            className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-gray-200 text-[11px] font-medium text-gray-800 cursor-pointer"
          >
            Copy
          </button>
          <button
            type="button"
            className="px-3 py-1 rounded-full bg-[#111318] hover:bg-gray-800 text-white text-[11px] font-medium flex items-center gap-1 cursor-pointer"
          >
            ↗ Open
          </button>
        </div>
      </main>
    </div>
  );
}