import React, { useState } from "react";

const OCT_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const ALREADY_BLOCKED = [15, 16, 17, 18];

export default function UnavailableDaysModal({ onClose, onAddDays }) {
  const [selected, setSelected] = useState([20, 21, 22]);
  const [note, setNote] = useState("Gps shoot");

  const sortedSelected = [...selected].sort((a, b) => a - b);
  const firstSelected = sortedSelected[0];
  const lastSelected = sortedSelected[sortedSelected.length - 1];

  const toggleDay = (day) => {
    if (ALREADY_BLOCKED.includes(day)) return;
    setSelected((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="w-full max-w-[440px] bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-gray-100 p-6 select-none font-['Geist',sans-serif]">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <h3 className="text-[17px] font-bold text-gray-900 tracking-tight">
          Add unavailable days
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="text-gray-400 hover:text-gray-700 text-base cursor-pointer leading-none"
        >
          ✕
        </button>
      </div>
      <p className="text-[12px] text-gray-500 mb-4">
        Pick the days you'll be unavailable. No one can book you on these days.
      </p>

      {/* Calendar Box */}
      <div className="border border-gray-200 rounded-2xl p-5 mb-4">
        {/* Month Header */}
        <div className="flex items-center justify-between text-[13px] font-semibold text-gray-900 mb-4">
          <button
            type="button"
            className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span>October 2026</span>
          <button
            type="button"
            className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Weekday labels */}
        <div className="grid grid-cols-7 text-center text-[11px] font-medium text-gray-400 mb-2">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        {/* Days Grid — zero horizontal gap so range connects seamlessly */}
        <div className="grid grid-cols-7 gap-y-1 text-center text-[12px]">
          {/* Oct 2026 starts on Thursday -> 3 empty cells */}
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={`empty-${i}`} />
          ))}

          {OCT_DAYS.map((day) => {
            const blocked = ALREADY_BLOCKED.includes(day);
            const isSelected = selected.includes(day);
            const isFirst = isSelected && day === firstSelected;
            const isLast = isSelected && day === lastSelected;
            const isMiddle = isSelected && !isFirst && !isLast;
            const isSingle = isFirst && isLast;

            let cellClass =
              "w-8 h-8 mx-auto flex items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100 cursor-pointer";

            if (blocked) {
              cellClass =
                "w-8 h-8 mx-auto flex items-center justify-center text-gray-300 cursor-not-allowed";
            } else if (isSingle) {
              cellClass =
                "w-8 h-8 mx-auto flex items-center justify-center bg-[#17181A] text-white font-semibold rounded-lg cursor-pointer";
            } else if (isFirst) {
              cellClass =
                "w-full h-8 flex items-center justify-center bg-[#17181A] text-white font-semibold rounded-l-lg rounded-r-none cursor-pointer";
            } else if (isLast) {
              cellClass =
                "w-full h-8 flex items-center justify-center bg-[#17181A] text-white font-semibold rounded-r-lg rounded-l-none cursor-pointer";
            } else if (isMiddle) {
              cellClass =
                "w-full h-8 flex items-center justify-center bg-[#E6E5E0] text-gray-900 font-semibold rounded-none cursor-pointer";
            }

            return (
              <div key={day} className="w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={cellClass}
                >
                  {day}
                </button>
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-gray-400 mt-4">
          Oct 15–18 is already unavailable (Travelling)
        </p>
      </div>

      {/* Selected Summary Bar */}
      <div className="bg-[#F2F1ED] rounded-xl px-3.5 py-3 text-[12px] font-medium text-gray-800 mb-4 flex items-center gap-2.5">
        <svg
          className="w-4 h-4 text-gray-700 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 9h18" />
        </svg>
        <span>
          {selected.length === 3 &&
          firstSelected === 20 &&
          lastSelected === 22
            ? "Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable"
            : selected.length === 1
            ? `Oct ${firstSelected} · 1 day unavailable`
            : selected.length > 1
            ? `Oct ${firstSelected} – Oct ${lastSelected} · ${selected.length} days unavailable`
            : "No days selected"}
        </span>
      </div>

      {/* Note Input */}
      <div className="mb-4">
        <label className="block text-[11.5px] font-medium text-gray-700 mb-1.5">
          Note for yourself (optional)
        </label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Gps shoot"
          className="w-full h-10 px-3.5 text-[12.5px] border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 text-gray-900"
        />
      </div>

      {/* Amber Warning Box */}
      <div className="bg-[#FFF4E5] border border-[#F4DFB3] rounded-2xl p-4 mb-5 text-[11.5px]">
        <div className="font-semibold text-[#9A6700] mb-2.5 flex items-center gap-1.5">
          <span>⚠</span> 2 booked calls fall on these days
        </div>

        <div className="space-y-1.5 text-gray-900 mb-2.5">
          <div>
            <span className="font-bold">Ananya Rao</span>{" "}
            <span className="text-gray-500 text-[11px]">
              Wed, Oct 21 · 6:00 PM · Voice
            </span>
          </div>
          <div>
            <span className="font-bold">Mannasarth</span>{" "}
            <span className="text-gray-500 text-[11px]">
              Thu, Oct 22 · 2:00 PM · Video
            </span>
          </div>
        </div>

        <p className="text-[10.5px] text-[#8A5A00] leading-relaxed">
          These calls stay booked. If you can't make one, cancel it from
          Upcoming — they'll get your booking link to pick another time.
        </p>
      </div>

      {/* Footer Buttons */}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 h-10 rounded-xl border border-gray-200 bg-white text-[12px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onAddDays?.({ selected: sortedSelected, note })}
          className="px-4 h-10 rounded-xl text-[12px] font-semibold bg-[#17181A] text-white hover:bg-gray-800 cursor-pointer"
        >
          Add unavailable days
        </button>
      </div>
    </div>
  );
}