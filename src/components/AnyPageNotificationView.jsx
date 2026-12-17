import React from "react";
import VideoIcon from "./VideoIcon";

export default function AnyPageNotificationView({ mode = "C51" }) {
  const isLive = mode === "C51b";

  return (
    <div className="w-full px-8 py-6 relative select-none bg-white min-h-full">
      {/* Background Dashboard Skeleton */}
      <div className="max-w-4xl">
        <h1 className="text-[20px] font-bold text-gray-900 tracking-tight">
          Good afternoon, Aanya
        </h1>
        <p className="text-[12px] text-gray-500 mb-5">
          Here's what's happening with your page today.
        </p>

        <div className="grid grid-cols-4 gap-3.5 mb-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="border border-gray-100 rounded-xl p-4 space-y-2.5 bg-white"
            >
              <div className="w-10 h-2.5 bg-gray-200 rounded" />
              <div className="w-16 h-2.5 bg-gray-200 rounded" />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="border border-gray-100 rounded-2xl p-5 space-y-3 bg-white h-64"
            >
              <div className="w-24 h-2.5 bg-gray-200 rounded" />
              <div className="w-36 h-2.5 bg-gray-200 rounded" />
              <div className="w-44 h-2.5 bg-gray-200 rounded" />
              <div className="w-32 h-2.5 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Top-Right Notification Popup */}
      <div className="absolute top-6 right-8 w-[360px] bg-white rounded-2xl shadow-[0_14px_40px_rgba(0,0,0,0.12)] border border-gray-100 p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-[#F5F6F9] text-gray-900 text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
              K
            </div>
            <div>
              <div
                className={`text-[10px] font-semibold uppercase tracking-wider mb-0.5 flex items-center gap-1.5 ${
                  isLive ? "text-red-600" : "text-[#5F5F69]"
                }`}
              >
                {isLive ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    LIVE NOW
                  </>
                ) : (
                  "STARTS IN 10 MIN"
                )}
              </div>

              <div className="text-[13px] font-bold text-gray-900 leading-snug">
                {isLive
                  ? "Kabir is waiting — your call has started"
                  : "Your call with Kabir is coming up"}
              </div>

              <div className="text-[11.5px] text-gray-500 mt-0.5">
                Kabir Singh · Video · 30 min
              </div>
            </div>
          </div>

          <button
            type="button"
            className="text-gray-400 hover:text-gray-700 text-sm cursor-pointer leading-none"
          >
            ✕
          </button>
        </div>

        <div className="flex items-center gap-2.5 mt-4">
          {isLive ? (
            <>
              <button
                type="button"
                className="w-[120px] h-10 rounded-xl border border-gray-200 bg-white text-[12px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer"
              >
                Dismiss
              </button>
              <button
                type="button"
                className="flex-1 h-10 rounded-xl bg-[#D9534F] text-white text-[12px] font-semibold hover:bg-[#c9433f] cursor-pointer flex items-center justify-center gap-1.5"
              >
                <VideoIcon className="w-3.5 h-3.5 text-white" />
                Join now
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="flex-1 h-10 rounded-xl border border-gray-200 bg-white text-[12px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer whitespace-nowrap px-3"
              >
                Remind me in 5 min
              </button>
              <button
                type="button"
                className="flex-1 h-10 rounded-xl bg-[#17181A] text-white text-[12px] font-semibold hover:bg-gray-800 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <VideoIcon className="w-3.5 h-3.5 text-white" />
                Open lobby
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}