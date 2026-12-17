import React, { useState } from "react";
import VideoIcon from "./VideoIcon";

function CalendarIcon({ className = "w-3.5 h-3.5 text-gray-700" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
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

function BellIcon({ className = "w-3.5 h-3.5 text-gray-500" }) {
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
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ClockIcon({ className = "w-3.5 h-3.5 text-gray-600" }) {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PhoneIcon({ className = "w-3.5 h-3.5 text-gray-500" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function CreditCardIcon({ className = "w-3.5 h-3.5 text-gray-500" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
    </svg>
  );
}

function CheckIcon({ className = "w-3.5 h-3.5 text-white" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function MoreDotsIcon({ className = "w-4 h-4 text-gray-500" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <circle cx="5" cy="12" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="19" cy="12" r="1.7" />
    </svg>
  );
}

function SparklesIcon({ className = "w-4 h-4 text-gray-900" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10.5 14.5A1.8 1.8 0 0 0 9 13L3.5 11.6a.4.4 0 0 1 0-.8L9 9.4A1.8 1.8 0 0 0 10.4 8L11.8 2.5a.4.4 0 0 1 .8 0L14 8a1.8 1.8 0 0 0 1.4 1.4l5.5 1.4a.4.4 0 0 1 0 .8L15.4 13a1.8 1.8 0 0 0-1.4 1.4l-1.4 5.5a.4.4 0 0 1-.8 0l-1.4-5.4z" />
      <path d="M19 3v3M17.5 4.5h3" />
    </svg>
  );
}

function StatIcon({ type }) {
  if (type === "audio") {
    return (
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 10v2a7 7 0 01-14 0v-2M12 19v3" />
      </svg>
    );
  }
  if (type === "video") {
    return <VideoIcon className="w-3.5 h-3.5" />;
  }
  if (type === "bookings") {
    return <CalendarIcon className="w-3.5 h-3.5" />;
  }
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path strokeLinecap="round" d="M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.5 5.5a9 9 0 000 13M18.5 5.5a9 9 0 010 13" />
    </svg>
  );
}

export default function BookingsFansView({
  mode = "C1",
  onManageAvailability,
  onScreenChange,
}) {
  const isC23SidePanel = mode === "C23";
  const isC36DeclineModal = mode === "C36";
  const isC32AfterDecline = mode === "C32";
  const isC49CancelAll = mode === "C49";

  const isUpcomingWindow = mode === "C48";
  const isLive = mode === "C50";
  const showFansTabs = isC23SidePanel || isC36DeclineModal;

  const [declineReason, setDeclineReason] = useState(
    "I'm not available then"
  );
  const [declineNote, setDeclineNote] = useState("");
  const [sendLink, setSendLink] = useState(true);

  const stats = [
    { label: "Total live streams", value: "1,000", type: "stream" },
    { label: "Total video calls", value: "1,000", type: "video" },
    { label: "Total audio calls", value: "1,000", type: "audio" },
    { label: "Total bookings", value: "1,000", type: "bookings" },
  ];

  const reasons = [
    "I'm not available then",
    "Not something I offer",
    "Fully booked this week",
    "Other",
  ];

  return (
    <div className="w-full min-h-full relative select-none bg-white overflow-y-auto">
      {/* Subtle dark overlay without blur when C23 Side Panel is open */}
      {isC23SidePanel && (
        <div className="fixed top-[52px] left-0 right-0 bottom-0 z-30 bg-black/15" />
      )}

      {/* Main Page Content */}
      <div
        className={`w-full px-8 py-6 pb-20 ${
          isC23SidePanel || isC36DeclineModal
            ? "pointer-events-none select-none"
            : ""
        }`}
      >
        {/* Top Row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-[20px] font-bold text-gray-900 tracking-tight">
              Bookings
            </h1>
            <p className="text-[12px] text-gray-500">
              Manage 1:1 call requests from fans and brands, and your upcoming
              calls.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {isC36DeclineModal && (
              <button
                type="button"
                className="h-9 px-3.5 rounded-xl border border-gray-200 bg-white text-[11.5px] font-semibold text-gray-900 flex items-center gap-2"
              >
                <VideoIcon className="w-3.5 h-3.5 text-gray-800" />
                Schedule a brand call
              </button>
            )}
            <button
              type="button"
              onClick={onManageAvailability}
              className="h-9 px-3.5 rounded-xl border border-gray-200 bg-white text-[11.5px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer flex items-center gap-2 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            >
              <CalendarIcon className="w-4 h-4 text-gray-800" />
              Manage availability & Pricing
            </button>
          </div>
        </div>

        {/* Brands | Fan tabs on C23 / C36 */}
        {showFansTabs && (
          <div className="inline-flex items-center gap-1 bg-[#F2F1ED] p-1 rounded-xl mb-5">
            <button
              type="button"
              className="px-3.5 py-1 rounded-lg text-[11.5px] font-medium text-gray-700"
            >
              Brands
            </button>
            <button
              type="button"
              className="px-3.5 py-1 rounded-lg bg-[#17181A] text-white text-[11.5px] font-semibold"
            >
              Fans
            </button>
          </div>
        )}

        {/* 4 Stat Cards */}
        {!isC23SidePanel && !isC36DeclineModal && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-gray-200/90 rounded-2xl p-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                <div className="bg-[#F5F6F9] rounded-xl px-3.5 py-3 mb-3.5">
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="w-6 h-6 rounded-lg bg-[#EDE4F9] text-[#7C3AED] flex items-center justify-center shrink-0">
                      <StatIcon type={stat.type} />
                    </span>
                    <span className="text-[12px] font-medium text-gray-500">
                      {stat.label}
                    </span>
                  </div>
                  <div className="text-[20px] font-bold text-gray-900 pl-0.5">
                    {stat.value}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[12px]">
                  <svg
                    className="w-3.5 h-3.5 text-emerald-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 17l6-6 4 4 8-8M14 7h7v7"
                    />
                  </svg>
                  <span className="font-semibold text-emerald-600">+12</span>
                  <span className="text-gray-400">from last week</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* Left 2 cols */}
          <div className="lg:col-span-2 space-y-6">
            {/* Needs your response */}
            <div>
              {/* Past calls right-aligned on its own row above (matches reference) */}
              <div className="flex justify-end mb-1.5">
                <button
                  type="button"
                  className="text-[11px] font-semibold text-gray-800 hover:underline cursor-pointer inline-flex items-center gap-1"
                >
                  Past calls
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>

              {/* Needs your response + Unanswered requests row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-gray-500 whitespace-nowrap">
                    NEEDS YOUR RESPONSE
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-gray-100 text-[10px] font-bold text-gray-800">
                    {isC32AfterDecline ? "1" : "2"}
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 truncate">
                  Unanswered requests expire after 48h or 2h before the call.
                </span>
              </div>

              <div className="space-y-3">
                {/* Request 1: Priya Sharma */}
                {!isC32AfterDecline && (
                  <div
                    className={`border rounded-2xl p-4 bg-white ${
                      isC23SidePanel
                        ? "border-gray-900 ring-1 ring-gray-900"
                        : "border-gray-200"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 text-xs font-bold flex items-center justify-center">
                          P
                        </div>
                        <div>
                          <div className="text-[13px] font-bold text-gray-900 flex items-center gap-2">
                            Priya Sharma
                            <span className="text-[11px] font-normal text-gray-500 inline-flex items-center gap-1">
                              <VideoIcon className="w-3.5 h-3.5 text-gray-500" />{" "}
                              Video · 30 min
                            </span>
                          </div>
                          <div className="text-[11px] text-gray-400">
                            @priya.wellness · First-time booking
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[13px] font-bold text-gray-900">
                          ₹1,500
                        </div>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold">
                          ⏱ Respond in 22h
                        </span>
                      </div>
                    </div>

                    <div className="text-[11.5px] font-medium text-gray-800 mb-2 flex items-center gap-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-gray-500" />
                      <span>Thu, Oct 8 · 4:00 – 4:30 PM</span>
                    </div>

                    {mode === "C1" && (
                      <div className="bg-[#F5F6F9] rounded-xl px-3 py-2 text-[11.5px] font-medium text-gray-700 mb-3 flex items-center gap-2">
                        <ClockIcon className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                        <span>
                          1 other request for this time · the first one you
                          accept gets the slot
                        </span>
                      </div>
                    )}

                    {(isC23SidePanel || isC36DeclineModal) && (
                      <>
                        <div className="bg-[#F5F6F9] rounded-xl px-3 py-2 text-[11px] text-gray-700 mb-2 flex items-center gap-2">
                          <ClockIcon className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                          <span>
                            1 other request for this time · the first one you
                            accept gets the slot
                          </span>
                        </div>
                        <p className="text-[11px] italic text-gray-500 mb-3">
                          "Excited to chat about my wellness routine — first
                          time booking!"
                        </p>
                      </>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => onScreenChange?.("C23")}
                        className="text-[11.5px] font-semibold text-gray-800 hover:underline cursor-pointer"
                      >
                        View details ›
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onScreenChange?.("C36")}
                          className="px-3.5 py-1.5 rounded-lg border border-gray-200 bg-white text-[11.5px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          className="px-3.5 py-1.5 rounded-lg bg-[#17181A] text-white text-[11.5px] font-semibold hover:bg-gray-800 cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <CheckIcon className="w-3.5 h-3.5 text-white" />
                          Accept
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Request 2: Rohan Mehta */}
                <div className="border border-gray-200 rounded-2xl p-4 bg-white">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-700 text-xs font-bold flex items-center justify-center">
                        R
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-gray-900 flex items-center gap-2">
                          Rohan Mehta
                          <span className="text-[11px] font-normal text-gray-500 inline-flex items-center gap-1">
                            <PhoneIcon className="w-3.5 h-3.5 text-gray-500" />
                            Voice · 15 min
                          </span>
                        </div>
                        <div className="text-[11px] text-gray-400">
                          @rohan.lifts · Booked 2 calls before
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[13px] font-bold text-gray-900">
                        ₹800
                      </div>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold">
                        ⏱ Respond in 40h
                      </span>
                    </div>
                  </div>

                  <div className="text-[11.5px] font-medium text-gray-800 mb-1 flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-gray-500" />
                    <span>Fri, Oct 9 · 11:00 – 11:15 AM</span>
                  </div>

                  {(isC23SidePanel || isC36DeclineModal || isC32AfterDecline) && (
                    <p className="text-[11px] italic text-gray-500 mb-2">
                      "Quick fitness Q&A, following up on your last reel."
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      className="text-[11.5px] font-semibold text-gray-800 hover:underline cursor-pointer"
                    >
                      View details ›
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="px-3.5 py-1.5 rounded-lg border border-gray-200 bg-white text-[11.5px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        className="px-3.5 py-1.5 rounded-lg bg-[#17181A] text-white text-[11.5px] font-semibold hover:bg-gray-800 cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <CheckIcon className="w-3.5 h-3.5 text-white" />
                        Accept
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-gray-500">
                  UPCOMING
                </span>
                <span className="px-1.5 py-0.5 rounded bg-gray-100 text-[10px] font-bold text-gray-800">
                  3
                </span>
              </div>

              <div className="border border-gray-200 rounded-2xl divide-y divide-gray-100 bg-white">
                {/* Row 1: Kabir Singh */}
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-11 rounded-xl flex flex-col items-center justify-center text-[9px] font-bold bg-[#17181A] text-white">
                      <span className="text-[8px] opacity-70">TODAY</span>
                      <span className="text-[13px] leading-none">5</span>
                    </div>
                    <div>
                      <div className="text-[12.5px] font-bold text-gray-900">
                        Kabir Singh
                      </div>
                      <div className="text-[11px] text-gray-500 flex items-center gap-1">
                        <VideoIcon className="w-3 h-3 text-gray-400" /> 4:00 –
                        4:30 PM · Video · 30 min · ₹1,500
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {(mode === "C1" || isC49CancelAll) && (
                      <span className="text-[11px] font-medium text-gray-600 inline-flex items-center gap-1.5">
                        <ClockIcon className="w-3.5 h-3.5 text-gray-500" />
                        Starts in 2h 15m
                      </span>
                    )}

                    {isUpcomingWindow && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10.5px] font-semibold inline-flex items-center gap-1">
                        <ClockIcon className="w-3 h-3 text-emerald-600" />
                        Starts in 8 min
                      </span>
                    )}
                    {isLive && (
                      <span className="px-2.5 py-1 rounded-full bg-red-50 text-red-600 text-[10.5px] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />{" "}
                        Live
                      </span>
                    )}

                    {mode === "C1" && (
                      <button
                        type="button"
                        className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-[11px] font-semibold text-gray-800 cursor-pointer"
                      >
                        Details
                      </button>
                    )}

                    {isUpcomingWindow && (
                      <button
                        type="button"
                        className="px-3 py-1.5 rounded-lg bg-[#17181A] text-white text-[11px] font-semibold flex items-center gap-1.5 hover:bg-gray-800 cursor-pointer"
                      >
                        <VideoIcon className="w-3.5 h-3.5 text-white" />
                        Join
                      </button>
                    )}

                    {isLive && (
                      <button
                        type="button"
                        className="px-3.5 py-1.5 rounded-lg bg-[#D9534F] text-white text-[11px] font-semibold flex items-center gap-1.5 hover:bg-[#c9433f] cursor-pointer"
                      >
                        <VideoIcon className="w-3.5 h-3.5 text-white" />
                        Join now
                      </button>
                    )}

                    <button
                      type="button"
                      className="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer shrink-0"
                    >
                      <MoreDotsIcon className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Row 2: Ananya Rao */}
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-11 rounded-xl bg-[#F5F6F9] text-gray-600 flex flex-col items-center justify-center text-[9px] font-bold">
                      <span className="text-[8px] opacity-70">WED</span>
                      <span className="text-[13px] leading-none">7</span>
                    </div>
                    <div>
                      <div className="text-[12.5px] font-bold text-gray-900">
                        Ananya Rao
                      </div>
                      <div className="text-[11px] text-gray-500 flex items-center gap-1">
                        <PhoneIcon className="w-3 h-3 text-gray-400" /> 6:00 –
                        6:15 PM · Voice · 15 min · ₹800
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-[11px] font-semibold text-gray-800 cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer shrink-0"
                    >
                      <MoreDotsIcon className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Row 3: Meera Iyer */}
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-11 rounded-xl bg-[#F5F6F9] text-gray-600 flex flex-col items-center justify-center text-[9px] font-bold">
                      <span className="text-[8px] opacity-70">SAT</span>
                      <span className="text-[13px] leading-none">10</span>
                    </div>
                    <div>
                      <div className="text-[12.5px] font-bold text-gray-900">
                        Meera Iyer
                      </div>
                      <div className="text-[11px] text-gray-500 flex items-center gap-1">
                        <VideoIcon className="w-3 h-3 text-gray-400" /> 12:00 –
                        12:30 PM · Video · 30 min · ₹1,500
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-[11px] font-semibold text-gray-800 cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      className="w-7 h-7 rounded-md flex items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer shrink-0"
                    >
                      <MoreDotsIcon className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>
              </div>

              {isC49CancelAll && (
                <div className="flex justify-center mt-6">
                  <button
                    type="button"
                    className="px-5 py-2.5 rounded-xl bg-[#E5484D] hover:bg-red-600 text-white text-[12px] font-semibold shadow-xs cursor-pointer"
                  >
                    Cancel all upcoming calls
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            {isC32AfterDecline && (
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-gray-200 rounded-2xl p-4 bg-white">
                  <div className="flex items-start gap-2 text-[11.5px] font-medium text-gray-600 leading-snug mb-2.5">
                    <BellIcon className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                    <span>Needs your response</span>
                  </div>
                  <div className="text-[20px] font-bold text-gray-900 leading-none mb-2">
                    03
                  </div>
                  <div className="text-[11px] text-gray-400 leading-snug">
                    2 from fans · 2 from brands
                  </div>
                </div>

                <div className="border border-gray-200 rounded-2xl p-4 bg-white">
                  <div className="flex items-start gap-2 text-[11.5px] font-medium text-gray-600 leading-snug mb-2.5">
                    <CalendarIcon className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                    <span>Upcoming this week</span>
                  </div>
                  <div className="text-[20px] font-bold text-gray-900 leading-none mb-2">
                    05
                  </div>
                  <div className="text-[11px] text-gray-400 leading-snug">
                    Next: Today, 4:00 PM
                  </div>
                </div>

                <div className="col-span-2 border border-gray-200 rounded-2xl p-4 bg-white">
                  <div className="flex items-center gap-2 text-[11.5px] font-medium text-gray-600 mb-2">
                    <CreditCardIcon className="w-4 h-4 text-gray-500 shrink-0" />
                    <span>Earned from calls · Oct</span>
                  </div>
                  <div className="text-[22px] font-bold text-gray-900 leading-none mb-2">
                    ₹24,300
                  </div>
                  <div className="text-[11px] text-gray-400 font-medium">
                    +18% vs September
                  </div>
                </div>
              </div>
            )}

            {isC36DeclineModal && (
              <div className="border border-gray-200 rounded-2xl p-4 bg-white">
                <div className="text-[12.5px] font-bold text-gray-900 mb-1">
                  Your booking link
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed mb-3">
                  One link for everyone — bio, stories, emails, media kit.
                  Fans and brands book from the same hours and tell us who they
                  are when booking.
                </p>
                <div className="flex items-center justify-between bg-[#F5F6F9] rounded-lg px-2.5 py-2 text-[11px] mb-2.5">
                  <span className="font-medium text-gray-800">
                    🔗 creator.link/aisha
                  </span>
                  <button
                    type="button"
                    className="font-semibold text-gray-900 hover:underline"
                  >
                    Copy
                  </button>
                </div>
                <button
                  type="button"
                  className="text-[11px] font-semibold text-gray-700 hover:underline"
                >
                  ↗ Preview booking page
                </button>
              </div>
            )}

            {/* Dark Next Call Card */}
            <div className="bg-[#17181A] text-white rounded-2xl p-4 shadow-md">
              <div className="flex items-center justify-between text-[10.5px] mb-3">
                <span className="text-gray-400 font-medium">
                  {isLive ? "Live now" : "Next call"}
                </span>
                <span className="text-gray-300 font-semibold">
                  {mode === "C1" || isC49CancelAll
                    ? "in 2h 15m"
                    : isUpcomingWindow
                    ? "in 8 min"
                    : isC32AfterDecline
                    ? "in 2h 15m"
                    : "Started 2 min ago"}
                </span>
              </div>

              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-full bg-white/15 text-white text-xs font-bold flex items-center justify-center">
                  K
                </div>
                <div>
                  <div className="text-[12.5px] font-bold">Kabir Singh</div>
                  <div className="text-[10.5px] text-gray-400">
                    Today · 4:00 PM · Video · 30 min
                  </div>
                </div>
              </div>

              {(mode === "C1" ||
                isC49CancelAll ||
                isC32AfterDecline ||
                isC36DeclineModal) && (
                <>
                  <div className="w-full py-2 rounded-lg bg-white/10 text-center text-[11.5px] font-semibold text-gray-200 mb-2.5">
                    Opens at 3:50 PM
                  </div>
                  <p className="text-[10px] text-gray-400">
                    You can join 10 minutes before the call.
                  </p>
                </>
              )}

              {isUpcomingWindow && (
                <>
                  <button
                    type="button"
                    className="w-full py-2 rounded-lg bg-white text-gray-900 text-[11.5px] font-bold hover:bg-gray-100 cursor-pointer mb-2.5"
                  >
                    Join call
                  </button>
                  <p className="text-[10px] text-gray-400">
                    Check your camera and mic in the lobby before Aanya joins.
                  </p>
                </>
              )}

              {isLive && (
                <>
                  <button
                    type="button"
                    className="w-full py-2 rounded-xl bg-[#D9534F] text-white text-[12px] font-semibold hover:bg-[#c9433f] cursor-pointer mb-2.5 flex items-center justify-center gap-2"
                  >
                    <VideoIcon className="w-4 h-4 text-white" />
                    Join now
                  </button>
                  <p className="text-[10px] text-gray-400">
                    Kabir is waiting for you.
                  </p>
                </>
              )}
            </div>

            {/* AI Agent Card */}
            {!isC36DeclineModal && (
              <div className="border border-gray-200 rounded-2xl px-4 py-3.5 bg-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <SparklesIcon className="w-4 h-4 text-gray-900 shrink-0" />
                  <span className="text-[12px] font-medium text-gray-900 leading-snug">
                    Your AI agent spoke with 2 brands — Zomato and Lenskart
                  </span>
                </div>

                <button
                  type="button"
                  className="font-semibold text-[12px] text-gray-900 whitespace-nowrap flex items-center gap-1 hover:underline cursor-pointer shrink-0"
                >
                  View all
                  <svg
                    className="w-3.5 h-3.5 text-gray-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ================= C23 — FAN REQUEST SIDE PANEL ================= */}
      {isC23SidePanel && (
        <aside className="fixed top-[52px] right-0 bottom-0 z-40 w-full max-w-[420px] bg-white rounded-l-2xl border-l border-gray-200 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-2 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-700 text-xs font-bold flex items-center justify-center">
                  P
                </div>
                <div>
                  <div className="text-[14px] font-bold text-gray-900">
                    Priya Sharma
                  </div>
                  <div className="text-[11.5px] text-gray-400">
                    @priya.wellness · Fan since Aug 2026
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#F5F6F9] text-gray-700 text-[10px] font-medium">
                      First-time booking
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold">
                      ⏱ Respond in 22h
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onScreenChange?.("C1")}
                className="text-gray-400 hover:text-gray-700 text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="border-t border-gray-100 my-4" />

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#F5F6F9] flex items-center justify-center shrink-0">
                  <VideoIcon className="w-4 h-4 text-gray-700" />
                </span>
                <div>
                  <div className="text-[11px] text-gray-500">Call</div>
                  <div className="text-[13px] font-bold text-gray-900">
                    Video call · 30 min
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#F5F6F9] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-4 h-4 text-gray-700" />
                </span>
                <div>
                  <div className="text-[11px] text-gray-500">When</div>
                  <div className="text-[13px] font-bold text-gray-900">
                    Thu, Oct 8 · 4:00 – 4:30 PM IST
                  </div>
                  <div className="text-[11.5px] text-gray-400 mt-0.5 leading-relaxed">
                    1 other request for this time — the first one you accept
                    gets the slot
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#F5F6F9] flex items-center justify-center shrink-0">
                  <CreditCardIcon className="w-4 h-4 text-gray-700" />
                </span>
                <div>
                  <div className="text-[11px] text-gray-500">Payment</div>
                  <div className="text-[13px] font-bold text-gray-900">
                    ₹1,500 paid
                  </div>
                  <div className="text-[11.5px] text-gray-400 mt-0.5 leading-relaxed">
                    Held safely until you accept. Refunded to Priya
                    automatically if you decline.
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="bg-[#F5F6F9] rounded-2xl p-4">
                <div className="text-[11.5px] font-semibold text-gray-600 mb-1.5">
                  Message from Priya
                </div>
                <p className="text-[12.5px] text-gray-900 leading-relaxed">
                  "Excited to chat about my wellness routine — first time
                  booking! I'd love tips on building a morning habit."
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-4 border-t border-gray-100 mt-6">
            <button
              type="button"
              onClick={() => onScreenChange?.("C36")}
              className="flex-1 h-10 rounded-xl border border-[#E5484D]/40 text-[#E5484D] bg-white hover:bg-red-50 text-[12px] font-semibold cursor-pointer"
            >
              Decline
            </button>
            <button
              type="button"
              className="flex-1 h-10 rounded-xl bg-[#17181A] text-white hover:bg-gray-800 text-[12px] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <CheckIcon className="w-3.5 h-3.5 text-white" />
              Accept
            </button>
          </div>
        </aside>
      )}

      {/* ================= C36 — DECLINE PRIYA'S REQUEST MODAL ================= */}
      {isC36DeclineModal && (
        <div className="fixed top-[52px] left-0 right-0 bottom-0 z-50 bg-black/35 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-[440px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-1">
              <h3 className="text-[16px] font-bold text-gray-900">
                Decline Priya's request?
              </h3>
              <button
                type="button"
                onClick={() => onScreenChange?.("C1")}
                className="text-gray-400 hover:text-gray-700 text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[11.5px] text-gray-500 mb-4">
              Thu, Oct 8 · 4:00 PM · Video · 30 min · ₹1,500
            </p>

            <div className="mb-4">
              <div className="text-[11px] font-semibold text-gray-800 mb-2">
                Reason
              </div>
              <div className="flex flex-wrap gap-2">
                {reasons.map((r) => {
                  const active = declineReason === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setDeclineReason(r)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#17181A] text-white"
                          : "bg-[#F5F6F9] text-gray-800 hover:bg-gray-200"
                      }`}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-3">
              <div className="text-[11px] font-semibold text-gray-800 mb-0.5">
                Message for Priya{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </div>
              <p className="text-[10.5px] text-gray-400 mb-2">
                Priya will see this. A short note on why helps.
              </p>
              <div className="relative">
                <textarea
                  rows={3}
                  maxLength={300}
                  value={declineNote}
                  onChange={(e) => setDeclineNote(e.target.value)}
                  placeholder={`e.g. "So sorry Priya, I'm travelling that day — would love to chat another time"`}
                  className="w-full p-3 text-[11.5px] border border-gray-300 rounded-xl focus:outline-none focus:border-gray-500 resize-none text-gray-800 placeholder-gray-400"
                />
                <span className="absolute bottom-2 right-3 text-[10px] text-gray-400">
                  {declineNote.length} / 300
                </span>
              </div>
            </div>

            <label className="flex items-start gap-2 cursor-pointer mb-3">
              <input
                type="checkbox"
                checked={sendLink}
                onChange={(e) => setSendLink(e.target.checked)}
                className="mt-0.5 w-3.5 h-3.5 rounded accent-black"
              />
              <div>
                <div className="text-[11.5px] font-semibold text-gray-900">
                  Send my booking link so Priya can pick another time
                </div>
                <div className="text-[10.5px] text-gray-400">
                  They'll see your open times for the next 30 days.
                </div>
              </div>
            </label>

            <div className="bg-[#F5F6F9] rounded-xl px-3 py-2.5 text-[11px] text-gray-700 mb-5 flex items-center gap-2">
              <CreditCardIcon className="w-3.5 h-3.5 text-gray-600 shrink-0" />
              <span>
                Priya gets her ₹1,500 back automatically. The slot opens up for
                others.
              </span>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => onScreenChange?.("C1")}
                className="px-4 h-9 rounded-lg border border-gray-200 bg-white text-[11.5px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => onScreenChange?.("C32")}
                className="px-4 h-9 rounded-lg bg-[#E5484D] hover:bg-red-600 text-white text-[11.5px] font-semibold cursor-pointer"
              >
                Decline request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= C32 — AFTER DECLINE NUDGE TOAST ================= */}
      {isC32AfterDecline && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2E7D5B] text-white text-[11.5px] font-medium px-4 py-2.5 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.18)] flex items-center gap-2.5">
          <span>✓</span>
          <span>Request declined · Priya is refunded ₹1,500</span>
          <button
            type="button"
            onClick={() => onScreenChange?.("C1")}
            className="underline font-semibold ml-1 cursor-pointer"
          >
            Undo
          </button>
        </div>
      )}
    </div>
  );
}