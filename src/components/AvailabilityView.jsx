import React, { useState } from "react";

const START_TIME_OPTIONS = [
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
];

const END_TIME_OPTIONS = [
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
];

// C26 background data
const C26_DAYS = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "2:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [{ start: "10:00 AM", end: "6:00 PM" }],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { start: "11:00 AM", end: "1:00 PM" },
      { start: "2:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [{ start: "10:00 AM", end: "4:00 PM" }],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ start: "11:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [],
  },
];

// C26b background data (Mon–Fri already have same hours)
const C26B_DAYS = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ start: "11:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [],
  },
];

const DEFAULT_DAYS = [
  {
    day: "Monday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "3:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Tuesday",
    enabled: true,
    slots: [
      { start: "10:00 AM", end: "1:00 PM" },
      { start: "2:00", end: "6:00 PM" },
    ],
  },
  {
    day: "Wednesday",
    enabled: true,
    slots: [{ start: "10:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Thursday",
    enabled: true,
    slots: [{ start: "11:00 AM", end: "1:00 PM" }],
  },
  {
    day: "Friday",
    enabled: true,
    slots: [{ start: "10:00 AM", end: "4:00 PM" }],
  },
  {
    day: "Saturday",
    enabled: true,
    slots: [{ start: "11:00 AM", end: "2:00 PM" }],
  },
  {
    day: "Sunday",
    enabled: false,
    slots: [],
  },
];

const formatShortRange = (slots) =>
  slots.map((s) => `${s.start} – ${s.end}`).join(", ");

export default function AvailabilityView({
  screenId = "C5",
  onBackToBookings,
  onScreenChange,
  unavailableDays,
  onOpenUnavailableModal,
}) {
  const isSavingScreen = screenId === "C40";
  const isSavedToastScreen = screenId === "C40b";
  const isUnsavedLeaveModal = screenId === "C41";
  const isUnsavedTabModal = screenId === "C42";
  const isInlineEditScreen = screenId === "C25";
  const isCopyC26 = screenId === "C26";
  const isCopyC26b = screenId === "C26b";

  const showPricingTabs =
    isUnsavedLeaveModal || isUnsavedTabModal || screenId === "C5";

  const [days, setDays] = useState(
    isCopyC26b ? C26B_DAYS : isCopyC26 ? C26_DAYS : DEFAULT_DAYS
  );
  const [dirty, setDirty] = useState(!isSavedToastScreen);
  const [isSaving, setIsSaving] = useState(isSavingScreen);
  const [showToast, setShowToast] = useState(isSavedToastScreen);
  const [modalDismissed, setModalDismissed] = useState(false);

  const showUnsavedModal =
    (isUnsavedLeaveModal || isUnsavedTabModal) && !modalDismissed;

  // C25 inline edit state
  const [editingDayIndex, setEditingDayIndex] = useState(
    isInlineEditScreen ? 0 : null
  );
  const [draftStart, setDraftStart] = useState("7:00 PM");
  const [draftEnd, setDraftEnd] = useState("9:00 PM");
  const [openDropdown, setOpenDropdown] = useState(
    isInlineEditScreen ? "start" : null
  );

  // C26 / C26b Copy popover state
  const [copyPopoverDayIndex, setCopyPopoverDayIndex] = useState(
    isCopyC26 ? 0 : isCopyC26b ? 1 : null
  );
  const [copyTargets, setCopyTargets] = useState(
    isCopyC26
      ? ["Tuesday", "Wednesday", "Thursday", "Friday"]
      : isCopyC26b
        ? ["Saturday"]
        : []
  );

  const markDirty = () => {
    setDirty(true);
    setShowToast(false);
  };

  const handleAddSlotRow = (idx) => {
    setEditingDayIndex(idx);
    setDraftStart("7:00 PM");
    setDraftEnd("9:00 PM");
    setOpenDropdown(null);
  };

  const confirmAddSlot = (idx) => {
    setDays((prev) =>
      prev.map((d, i) =>
        i === idx
          ? {
            ...d,
            enabled: true,
            slots: [...d.slots, { start: draftStart, end: draftEnd }],
          }
          : d
      )
    );
    setEditingDayIndex(null);
    setOpenDropdown(null);
    markDirty();
  };

  const openCopyPopover = (idx) => {
    if (copyPopoverDayIndex === idx) {
      setCopyPopoverDayIndex(null);
      return;
    }
    const source = days[idx];
    const targets = [];
    days.forEach((d, i) => {
      if (i === idx) return;
      const same =
        d.enabled &&
        d.slots.length === source.slots.length &&
        d.slots.every(
          (s, k) =>
            s.start === source.slots[k]?.start &&
            s.end === source.slots[k]?.end
        );
      if (!same && d.enabled) targets.push(d.day);
    });
    setCopyPopoverDayIndex(idx);
    setCopyTargets(targets.slice(0, 4));
  };

  const applyCopy = () => {
    if (copyPopoverDayIndex === null) return;
    const source = days[copyPopoverDayIndex];
    setDays((prev) =>
      prev.map((d) =>
        copyTargets.includes(d.day)
          ? { ...d, enabled: true, slots: source.slots.map((s) => ({ ...s })) }
          : d
      )
    );
    setCopyPopoverDayIndex(null);
    markDirty();
  };

  const handleSave = () => {
    if (isSaving || !dirty) return;
    setIsSaving(true);
    setShowToast(false);
    setTimeout(() => {
      setIsSaving(false);
      setDirty(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3500);
    }, 900);
  };

  return (
    <div className="w-full min-h-full px-8 py-5 select-none bg-white relative">
      <button
        type="button"
        onClick={onBackToBookings}
        className="text-[11.5px] text-gray-500 hover:text-gray-800 mb-1 cursor-pointer"
      >
        ← Bookings
      </button>

      <div className="flex items-start justify-between mb-3">
        <div>
          <h1 className="text-[20px] font-bold text-gray-900 tracking-tight">
            {showPricingTabs ? "Availability & pricing" : "Availability"}
          </h1>
          <p className="text-[12px] text-gray-500">
            Set when people can book you, and what your calls cost.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="h-9 px-3 rounded-lg border border-gray-200 text-[11.5px] font-medium text-gray-800 bg-white flex items-center gap-1.5 cursor-default"
          >
            <svg
              className="w-3.5 h-3.5 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>Asia/Kolkata (IST)</span>
            <svg
              className="w-3 h-3 text-gray-400 ml-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || !dirty}
            className={`h-9 min-w-[124px] px-4 rounded-lg text-[11.5px] font-semibold transition-colors ${isSaving
                ? "bg-[#232428] text-white cursor-wait"
                : dirty
                  ? "bg-[#161719] text-white hover:bg-gray-800 cursor-pointer"
                  : "bg-[#ECEBE8] text-gray-400 cursor-not-allowed"
              }`}
          >
            {isSaving ? "Saving..." : "Save availability"}
          </button>
        </div>
      </div>

      {/* Availability | Pricing Tabs */}
      {showPricingTabs && (
        <div className="inline-flex items-center gap-1 bg-[#F2F1ED] p-1 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => setModalDismissed(true)}
            className="px-3.5 py-1.5 rounded-lg bg-[#17181A] text-white text-[11.5px] font-semibold cursor-pointer"
          >
            Availability
          </button>
          <button
            type="button"
            onClick={() => {
              if (dirty) {
                setModalDismissed(false);
                onScreenChange?.("C42");
              }
            }}
            className="px-3.5 py-1.5 rounded-lg text-gray-600 text-[11.5px] font-medium hover:text-gray-900 cursor-pointer"
          >
            Pricing
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 w-full">
        {/* Left: Weekly Hours */}
        <div className="lg:col-span-2 border border-gray-200 rounded-2xl p-6 bg-white relative">
          <h2 className="text-[14px] font-bold text-gray-900 mb-1">
            Weekly hours
          </h2>
          <p className="text-[12px] text-gray-500 mb-5 leading-relaxed">
            Set when you're free. Fans and brands book from these hours — you
            approve every request. Brand calls follow your AI agent's hours
            while it's on.
          </p>

          <div className="divide-y divide-gray-100">
            {days.map((d, idx) => (
              <div
                key={d.day}
                className="py-3 flex items-start justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2.5 w-28 shrink-0 pt-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDays((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, enabled: !item.enabled } : item
                        )
                      );
                      markDirty();
                    }}
                    className={`w-4 h-4 rounded flex items-center justify-center text-[10px] cursor-pointer ${d.enabled
                        ? "bg-[#161719] text-white"
                        : "border border-gray-300 bg-white text-transparent"
                      }`}
                  >
                    ✓
                  </button>
                  <span className="font-semibold text-gray-800 text-[12px]">
                    {d.day}
                  </span>
                </div>

                <div className="flex-1 flex flex-col gap-2">
                  {!d.enabled ? (
                    <span className="text-[12px] text-gray-400 pt-1.5">
                      Unavailable
                    </span>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-2">
                        {d.slots.map((slot, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-[12px] font-medium text-gray-900"
                          >
                            {slot.start} – {slot.end}
                          </span>
                        ))}

                        {editingDayIndex !== idx && (
                          <button
                            type="button"
                            onClick={() => handleAddSlotRow(idx)}
                            className="w-7 h-7 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm cursor-pointer flex items-center justify-center"
                          >
                            +
                          </button>
                        )}
                      </div>

                      {editingDayIndex === idx && (
                        <div className="inline-flex items-center gap-1.5 p-1 bg-[#F4F3EF] rounded-xl w-fit relative">
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenDropdown(
                                  openDropdown === "start" ? null : "start"
                                )
                              }
                              className="px-3 py-1.5 rounded-lg border border-[#2A2A2A] bg-white text-[12px] font-medium text-gray-900 cursor-pointer flex items-center gap-2"
                            >
                              {draftStart}
                              <svg
                                className="w-3 h-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </button>

                            {openDropdown === "start" && (
                              <div className="absolute left-0 top-10 z-30 w-40 bg-white border border-gray-100 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.13)] py-1.5 text-[12px]">
                                {START_TIME_OPTIONS.map((t) => {
                                  const inUse =
                                    t === "6:00 PM" ||
                                    d.slots.some((s) => s.start === t);
                                  const selected = draftStart === t;
                                  return (
                                    <button
                                      key={t}
                                      type="button"
                                      disabled={inUse}
                                      onClick={() => {
                                        setDraftStart(t);
                                        setOpenDropdown(null);
                                      }}
                                      className={`w-full px-3.5 py-1.5 flex items-center justify-between ${inUse
                                          ? "text-gray-300 cursor-not-allowed"
                                          : selected
                                            ? "bg-[#F2F1ED] text-gray-900 font-semibold cursor-pointer"
                                            : "text-gray-800 hover:bg-gray-50 cursor-pointer"
                                        }`}
                                    >
                                      <span>{t}</span>
                                      {inUse && (
                                        <span className="text-[10px] text-gray-300 font-normal">
                                          In use
                                        </span>
                                      )}
                                      {!inUse && selected && (
                                        <span className="text-gray-900">✓</span>
                                      )}
                                    </button>
                                  );
                                })}
                                <div className="px-3.5 pt-2 pb-1 mt-1 text-[10px] leading-snug text-gray-400 border-t border-gray-100">
                                  Times already in your hours are greyed out.
                                </div>
                              </div>
                            )}
                          </div>

                          <span className="text-gray-500 font-medium">–</span>

                          <div className="relative">
                            <button
                              type="button"
                              onClick={() =>
                                setOpenDropdown(
                                  openDropdown === "end" ? null : "end"
                                )
                              }
                              className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-[12px] font-medium text-gray-900 cursor-pointer flex items-center gap-2"
                            >
                              {draftEnd}
                              <svg
                                className="w-3 h-3 text-gray-500"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </button>

                            {openDropdown === "end" && (
                              <div className="absolute left-0 top-10 z-30 w-32 bg-white border border-gray-100 rounded-2xl shadow-xl py-1.5 text-[12px]">
                                {END_TIME_OPTIONS.map((t) => (
                                  <button
                                    key={t}
                                    type="button"
                                    onClick={() => {
                                      setDraftEnd(t);
                                      setOpenDropdown(null);
                                    }}
                                    className={`w-full px-3.5 py-1.5 text-left flex items-center justify-between ${draftEnd === t
                                        ? "bg-[#F2F1ED] font-semibold text-gray-900"
                                        : "text-gray-800 hover:bg-gray-50"
                                      }`}
                                  >
                                    <span>{t}</span>
                                    {draftEnd === t && <span>✓</span>}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => confirmAddSlot(idx)}
                            className="w-7 h-7 rounded-lg bg-[#161719] text-white text-[12px] flex items-center justify-center cursor-pointer hover:bg-gray-800"
                          >
                            ✓
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setEditingDayIndex(null);
                              setOpenDropdown(null);
                            }}
                            className="w-7 h-7 rounded-lg bg-[#EAE9E5] text-gray-500 hover:text-gray-800 text-[12px] flex items-center justify-center cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Copy Button + Popover */}
                <div className="relative pt-1.5">
                  <button
                    type="button"
                    onClick={() => openCopyPopover(idx)}
                    className="text-[11.5px] text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    Copy
                  </button>

                  {copyPopoverDayIndex === idx && (
                    <div className="absolute right-0 top-8 z-40 w-[252px] bg-white border border-gray-100 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.15)] p-4 text-left">
                      <div className="text-[13px] font-bold text-gray-900 mb-0.5">
                        Copy {days[idx].day}'s hours to
                      </div>
                      <div className="text-[11px] text-gray-500 mb-2.5">
                        {days[idx].slots
                          .map((s) => `${s.start} – ${s.end}`)
                          .join(", ")}
                      </div>

                      {days.some(
                        (d, i) =>
                          i !== idx &&
                          d.enabled &&
                          formatShortRange(d.slots) ===
                          formatShortRange(days[idx].slots)
                      ) && (
                          <div className="bg-[#F2F1ED] rounded-lg px-2.5 py-2 text-[10.5px] text-gray-700 mb-2.5 leading-relaxed">
                            Mon, Wed, Thu and Fri already have these hours —
                            nothing to copy there.
                          </div>
                        )}

                      <div className="space-y-2 mb-3">
                        {days
                          .filter((_, i) => i !== idx)
                          .map((target) => {
                            const isSame =
                              target.enabled &&
                              formatShortRange(target.slots) ===
                              formatShortRange(days[idx].slots);
                            const checked = isSame
                              ? true
                              : copyTargets.includes(target.day);
                            return (
                              <label
                                key={target.day}
                                className={`flex items-center justify-between text-[11.5px] ${isSame
                                    ? "text-gray-400"
                                    : "text-gray-800 cursor-pointer"
                                  }`}
                              >
                                <span className="flex items-center gap-2">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    disabled={isSame}
                                    onChange={() =>
                                      setCopyTargets((prev) =>
                                        prev.includes(target.day)
                                          ? prev.filter((d) => d !== target.day)
                                          : [...prev, target.day]
                                      )
                                    }
                                    className={`w-3.5 h-3.5 rounded border-gray-300 accent-[#161719] ${isSame ? "opacity-40" : ""
                                      }`}
                                  />
                                  {target.day}
                                </span>
                                {isSame ? (
                                  <span className="text-[9.5px] text-gray-400">
                                    Same hours
                                  </span>
                                ) : !target.enabled ? (
                                  <span className="text-[9.5px] text-gray-400">
                                    Turns it on
                                  </span>
                                ) : null}
                              </label>
                            );
                          })}
                      </div>

                      <p className="text-[9.5px] text-gray-400 mb-3.5">
                        Replaces the hours on the days you pick.
                      </p>

                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setCopyPopoverDayIndex(null)}
                          className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-[11.5px] font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={applyCopy}
                          className="px-3.5 py-1.5 rounded-lg text-[11.5px] font-semibold bg-[#161719] text-white hover:bg-gray-800 cursor-pointer"
                        >
                          {copyTargets.length === 1
                            ? `Copy to ${copyTargets[0]}`
                            : `Copy to ${copyTargets.length} days`}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Info Note */}
          <div className="mt-5 bg-[#F6F4F9] rounded-xl px-4 py-3 flex items-start gap-2.5 text-[11.5px] text-gray-600 leading-relaxed">
            <svg
              className="w-4 h-4 text-gray-500 shrink-0 mt-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.7}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"
              />
            </svg>
            <span>
              Changes to your hours only apply to new bookings — calls already
              booked won't change. Every request needs your approval, and
              unanswered requests expire after 48h or 2h before the call.
            </span>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Unavailable Days */}
          <div className="border border-gray-200 rounded-2xl p-5 bg-white">
            <h3 className="text-[14px] font-bold text-gray-900 mb-1">
              Unavailable days
            </h3>
            <p className="text-[11.5px] text-gray-500 mb-3.5 leading-relaxed">
              No one can book you on these days. If your AI agent is on, it
              still takes brand calls.
            </p>

            <div className="space-y-2 mb-3">
              <div className="bg-[#F6F4F9] rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-center leading-tight">
                    <div className="text-[9px] font-medium text-gray-400 uppercase">
                      OCT
                    </div>
                    <div className="text-[12px] font-bold text-gray-900">
                      15–18
                    </div>
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-gray-900">
                      Travelling
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Unavailable all day
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="text-gray-400 hover:text-gray-700 text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {unavailableDays.map((u, i) => (
                <div
                  key={i}
                  className="bg-[#F6F4F9] rounded-xl px-3.5 py-2.5 flex items-center justify-between"
                >
                  <div>
                    <div className="text-[12px] font-semibold text-gray-900">
                      Oct {u.selected.join(", ")}
                    </div>
                    <div className="text-[11px] text-gray-400">
                      {u.note || "Unavailable all day"}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-700 text-xs cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenUnavailableModal}
              className="w-full h-9 rounded-lg border border-gray-200 bg-white text-[12px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer"
            >
              Add unavailable days
            </button>
          </div>

          {/* Booking Rules */}
          <div className="border border-gray-200 rounded-2xl p-5 bg-white">
            <h3 className="text-[14px] font-bold text-gray-900 mb-1">
              Booking rules
            </h3>
            <p className="text-[11.5px] text-gray-500 mb-4">
              Recommended settings — most creators keep these.
            </p>

            <div className="space-y-3 text-[12px]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-gray-800">
                  Break between calls
                </span>
                <button
                  type="button"
                  className="bg-[#F6F4F9] rounded-lg px-3 py-1.5 text-[11.5px] font-semibold text-gray-900 flex items-center gap-2 cursor-default shrink-0"
                >
                  <span>15 min</span>
                  <svg
                    className="w-3 h-3 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-gray-800">
                  Notice before a booking
                </span>
                <button
                  type="button"
                  className="bg-[#F6F4F9] rounded-lg px-3 py-1.5 text-[11.5px] font-semibold text-gray-900 flex items-center gap-2 cursor-default shrink-0"
                >
                  <span>24 hours</span>
                  <svg
                    className="w-3 h-3 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-gray-800">Book up to</span>
                <button
                  type="button"
                  className="bg-[#F6F4F9] rounded-lg px-3 py-1.5 text-[11.5px] font-semibold text-gray-900 flex items-center gap-2 cursor-default shrink-0"
                >
                  <span>30 days ahead</span>
                  <svg
                    className="w-3 h-3 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <button
              type="button"
              className="mt-4 text-[11.5px] font-semibold text-gray-800 hover:underline cursor-pointer"
            >
              Reset to recommended
            </button>
          </div>

          {/* Barter collaborations */}
          <div className="border border-gray-200 rounded-2xl p-5 bg-white">
            <h3 className="text-[14px] font-bold text-gray-900 mb-1">
              Barter collaborations
            </h3>
            <p className="text-[11.5px] text-gray-500 mb-3 leading-relaxed">
              Whether brands can offer you a product-exchange deal instead of a
              paid one — based on your Instagram follower count.
            </p>

            <div className="flex items-start gap-1.5 text-[11.5px] font-semibold text-gray-900 mb-2">
              <span className="text-[13px] leading-none mt-0.5">●</span>
              <span className="leading-snug">
                Available to you — under 10,000 Instagram followers
              </span>
            </div>

            <p className="text-[10.5px] text-gray-500 leading-relaxed">
              AI never takes a barter call, even if your AI agent is on. You'll
              handle those yourself.
            </p>
          </div>
        </div>
      </div>

      {/* C40b Green Toast */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2E7D5B] text-white text-[11.5px] font-medium px-4 py-2.5 rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.18)] flex items-center gap-2">
          <svg
            className="w-3.5 h-3.5 text-white shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.4}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span>Availability saved · Your booked calls stay as they are</span>
        </div>
      )}

      {/* C41 / C42 Unsaved Changes Modal */}
      {/* C41 / C42 Unsaved Changes Modal */}
      {showUnsavedModal && (
        <div className="fixed top-[52px] left-0 right-0 bottom-0 z-40 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4">
          <div className="w-full max-w-[380px] bg-white rounded-2xl shadow-2xl p-6 text-left">
            <h3 className="text-[16px] font-bold text-gray-900 mb-2">
              Save changes to availability?
            </h3>
            <p className="text-[12px] text-gray-500 leading-relaxed mb-5">
              {isUnsavedLeaveModal
                ? "You changed your weekly hours. If you leave now, these changes won't be saved."
                : "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."}
            </p>

            <div className="flex items-center gap-2.5 mb-4">
              <button
                type="button"
                onClick={() => onBackToBookings?.()}
                className="flex-1 h-10 rounded-xl border border-gray-200 bg-white text-[12px] font-semibold text-gray-900 hover:bg-gray-50 cursor-pointer"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalDismissed(true);
                  if (isUnsavedLeaveModal) {
                    onBackToBookings?.();
                  } else {
                    onScreenChange?.("C5");
                  }
                }}
                className="flex-1 h-10 rounded-xl bg-[#17181A] text-white text-[12px] font-semibold hover:bg-gray-800 cursor-pointer"
              >
                {isUnsavedLeaveModal ? "Save and leave" : "Save availability"}
              </button>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setModalDismissed(true)}
                className="text-[11.5px] font-semibold text-gray-800 hover:underline cursor-pointer"
              >
                {isUnsavedLeaveModal ? "Keep editing" : "Stay on Availability"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}