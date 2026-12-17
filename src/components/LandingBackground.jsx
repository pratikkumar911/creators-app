import React from "react";

export default function LandingBackground({
  isModalOpen,
  onOpenAuth,
  onOpenDashboard,
}) {
  return (
    <div
      className={`transition-all duration-300 pt-4 select-none ${
        isModalOpen
          ? "blur-[5px] opacity-60 scale-[1.01] pointer-events-none"
          : "blur-0 opacity-100 scale-100"
      }`}
    >
      <header className="flex items-center justify-between px-12 py-5 bg-white border-b border-gray-100">
        <div className="w-24 h-6 bg-gray-200 rounded" />
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium text-gray-600">
          <span
            onClick={onOpenDashboard}
            className="cursor-pointer hover:text-gray-900"
          >
            Bookings Demo
          </span>
          <span className="cursor-pointer hover:text-gray-900">Nav 2</span>
          <span className="cursor-pointer hover:text-gray-900">Nav 3</span>
          <span className="cursor-pointer hover:text-gray-900">Nav 4</span>
        </nav>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenAuth}
            className="text-xs font-medium text-gray-700 hover:text-gray-900 cursor-pointer"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={onOpenAuth}
            className="text-xs font-medium bg-gray-900 text-white px-4 py-2 rounded-md hover:bg-gray-800 cursor-pointer"
          >
            Join as a Creator
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto text-center pt-12 px-4">
        <p className="text-[11px] tracking-widest uppercase text-gray-400 font-semibold mb-3">
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight leading-tight mb-4">
          Lo-Fi Dummy Headline Goes
          <br />
          Here
        </h1>
        <p className="text-sm text-gray-500 max-w-md mx-auto mb-6 leading-relaxed">
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>
        <div className="flex items-center justify-center gap-3 mb-10">
          <button
            type="button"
            onClick={onOpenAuth}
            className="bg-gray-900 text-white text-xs font-medium px-5 py-2.5 rounded-md hover:bg-gray-800 cursor-pointer"
          >
            Get Started
          </button>
          <button
            type="button"
            onClick={onOpenDashboard}
            className="bg-white border border-gray-300 text-gray-700 text-xs font-medium px-5 py-2.5 rounded-md hover:bg-gray-50 cursor-pointer"
          >
            Learn More
          </button>
        </div>

        <div className="w-full max-w-3xl mx-auto h-72 bg-gray-200/80 rounded flex items-center justify-center">
          <span className="text-xs font-medium text-gray-400 tracking-wider uppercase">
            IMAGE PLACEHOLDER
          </span>
        </div>
      </main>
    </div>
  );
}