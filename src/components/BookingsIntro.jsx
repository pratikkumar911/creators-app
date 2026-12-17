import React from "react";

function Calendar12Icon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M16 2v4M8 2v4M3 9h18" />
      <text
        x="12"
        y="17.5"
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="Geist, sans-serif"
      >
        12
      </text>
    </svg>
  );
}

export default function BookingsIntro({ onSetupBookings }) {
  return (
    <div className="w-full h-full px-8 py-6 select-none">
      <h1 className="text-xl font-bold text-gray-900 mb-0.5">Bookings</h1>
      <p className="text-xs text-gray-500 mb-5">
        Get booked by 1:1 calls by fans and brands.
      </p>

      {/* Hero Black Card */}
      <div className="w-full bg-[#151618] text-white rounded-[22px] p-9 mb-5 relative overflow-hidden flex items-center justify-between min-h-[265px]">
        {/* Concentric circles background */}
        <svg
          className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-[460px] h-[460px] pointer-events-none opacity-[0.14]"
          viewBox="0 0 460 460"
          fill="none"
        >
          <circle cx="280" cy="230" r="75" stroke="white" strokeWidth="1" />
          <circle cx="280" cy="230" r="140" stroke="white" strokeWidth="1" />
          <circle cx="280" cy="230" r="205" stroke="white" strokeWidth="1" />
          <circle cx="280" cy="230" r="270" stroke="white" strokeWidth="1" />
        </svg>

        <div className="max-w-[430px] z-10">
          <div className="text-[10px] font-semibold tracking-[0.12em] uppercase text-gray-400 mb-2.5">
            BOOKINGS · 1:1 CALLS
          </div>
          <h2 className="text-[28px] font-bold leading-[1.2] tracking-tight mb-2.5">
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p className="text-xs text-gray-400 leading-relaxed mb-5">
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <button
            type="button"
            onClick={onSetupBookings}
            className="bg-white text-gray-900 text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-gray-100 cursor-pointer inline-flex items-center gap-2 shadow-sm"
          >
            Set up bookings
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 17L17 7M17 7H9M17 7v8"
              />
            </svg>
          </button>
          <p className="text-[10px] text-gray-500 mt-3.5">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>

        {/* Right Tilted Mock Card + Handshake Pill */}
        <div className="hidden md:flex flex-col items-center gap-3.5 relative z-10 mr-8">
          {/* Tilted Priya Sharma Card */}
          <div className="bg-white text-gray-900 rounded-[14px] px-4 py-3.5 shadow-2xl w-[270px] rotate-[3deg] border border-black/5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-600 text-[10px] font-semibold flex items-center justify-center">
                  P
                </div>
                <div>
                  <div className="text-[12px] font-bold leading-tight">
                    Priya Sharma
                  </div>
                  <div className="text-[9.5px] text-gray-400 mt-0.5">
                    Video · 30 min · Thu 4:00 PM
                  </div>
                </div>
              </div>
              <span className="text-[12px] font-bold">₹1,500</span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex-1 py-1.5 rounded-lg border border-gray-200 text-[11px] font-semibold text-gray-800 bg-white"
              >
                Decline
              </button>
              <button
                type="button"
                className="flex-1 py-1.5 rounded-lg bg-[#151618] text-white text-[11px] font-semibold"
              >
                Accept
              </button>
            </div>
          </div>

          {/* Nike Pill with Handshake Icon */}
          <div className="bg-white text-gray-900 rounded-full px-3.5 py-1.5 text-[10px] font-semibold shadow-lg flex items-center gap-1.5 rotate-[1deg]">
            <svg
              className="w-3.5 h-3.5 text-gray-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m11 17 2 2a1 1 0 1 0 3-3" />
              <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
              <path d="m21 3 1 11h-2" />
              <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
              <path d="M3 4h8" />
            </svg>
            Nike wants a collab call
          </div>
        </div>
      </div>

      {/* Get Started Card — full-height vertical divider */}
      <div className="relative w-full border border-gray-200 rounded-2xl overflow-hidden">
        {/* Full-height vertical partition */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 z-10" />

        {/* Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="px-5 pt-5 pb-2">
            <span className="text-[10px] font-semibold tracking-wider uppercase text-gray-400">
              GET STARTED · 2 STEPS + 2 OPTIONAL
            </span>
          </div>
          <div className="px-5 pt-4 md:pt-5 pb-2 flex md:justify-end items-center gap-2 text-[11px] text-gray-400">
            <div className="w-16 h-1 bg-gray-200 rounded-full" />
            0 of 2 done
          </div>
        </div>

        {/* Two Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          {/* Step 1 */}
          <div className="px-5 pt-2 pb-5 md:pr-8 h-full">
            <div className="w-6 h-6 rounded-md bg-[#F6F4F9] text-gray-700 text-[11px] font-bold flex items-center justify-center mb-3">
              1
            </div>
            <h3 className="text-[13px] font-bold text-gray-900 mb-1">
              Set your hours & prices
            </h3>
            <p className="text-[11.5px] text-gray-500 mb-4 leading-relaxed">
              Pick when people can book you and what each call costs — all on
              one page.
            </p>
            <button
              type="button"
              onClick={onSetupBookings}
              className="bg-[#151618] text-white text-[11.5px] font-semibold px-3.5 py-2 rounded-xl hover:bg-gray-800 cursor-pointer inline-flex items-center gap-2"
            >
              <Calendar12Icon className="w-3.5 h-3.5 text-white" />
              Set hours & prices
            </button>
          </div>

          {/* Step 2 matching reference */}
          <div className="px-5 pt-4 md:pt-2 pb-5 md:pl-8 h-full">
            <div className="w-6 h-6 rounded-md bg-[#F6F4F9] text-gray-700 text-[11px] font-bold flex items-center justify-center mb-3">
              2
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[13px] font-bold text-gray-900">
                Let AI take brand calls
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-[#F6F4F9] text-[10.5px] font-medium text-gray-600">
                Optional
              </span>
            </div>
            <p className="text-[11.5px] text-gray-500 leading-relaxed">
              Your AI agent talks in your voice, finds out budget and timeline,
              and sends you a summary.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}