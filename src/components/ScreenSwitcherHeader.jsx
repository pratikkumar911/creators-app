import React from "react";

export const SCREENS = [
  { id: "C0", title: "C0 — Bookings: First-time intro", desc: "Hero + Get started setup for new creators." },
  { id: "C5", title: "C5 — Availability: Availability tab", desc: "Weekly hours, unavailable days, and booking rules." },
  { id: "C25", title: "C25 — Availability: + Add hours (inline edit)", desc: "User adding a new time slot from the dropdown." },
  { id: "C26", title: "C26 — Availability: Copy hours (Popover)", desc: "Copy Monday's hours to other days." },
  { id: "C26b", title: "C26b — Availability: Copy again (days already match)", desc: "Copy Tuesday's hours when other days already have the same hours." },
  { id: "C27", title: "C27 — Availability: Add unavailable days (Modal)", desc: "Calendar modal to block dates and note booked calls." },
  { id: "C40", title: "C40 — Availability: Save · Saving...", desc: "Save button shows in-progress state." },
  { id: "C40b", title: "C40b — Availability: Changes saved (Toast)", desc: "Green confirmation toast after saving." },
  { id: "C41", title: "C41 — Availability: Unsaved changes (Leave)", desc: "Confirmation modal when leaving with unsaved edits." },
  { id: "C42", title: "C42 — Availability: Switching tab with unsaved changes", desc: "Confirmation modal when switching to Pricing tab." },
  { id: "C48", title: "C48 — Bookings: Join window open (10 min before)", desc: "Upcoming call enters the 10-minute lobby window." },
  { id: "C50", title: "C50 — Bookings: Call has started (Join now)", desc: "Call is live and the creator needs to join." },
  { id: "C1", title: "C1 — Bookings: Landing (Fans)", desc: "Call requests and upcoming calls before the join window opens." },
  { id: "C23", title: "C23 — Calls: View details · Fan request (Side panel)", desc: "Side drawer showing Priya Sharma's full call request details." },
  { id: "C36", title: "C36 — Calls: Decline · Fan (Modal)", desc: "Decline request explanation modal with reason, note, and refund info." },
  { id: "C32", title: "C32 — Calls: After Decline (Priya refunded)", desc: "Bookings updated after declining Priya with refund nudge toast." },
  { id: "C49", title: "C49 — Calls: Upcoming call · More menu / Cancel all", desc: "Universal cancel all upcoming calls action." },
  { id: "C51", title: "C51 — Any page: Upcoming call notification", desc: "Top-right toast 10 minutes before a call starts." },
  { id: "C51b", title: "C51b — Any page: Call started notification", desc: "Top-right LIVE NOW notification when the call begins." },
];

export default function ScreenSwitcherHeader({ currentId, onChange }) {
  const active = SCREENS.find((s) => s.id === currentId) || SCREENS[0];

  return (
    <div className="relative z-[100] h-[52px] w-full bg-[#18181B] text-white px-6 py-2.5 flex items-center justify-between gap-4 shrink-0 border-b border-white/10">
      <div className="min-w-0">
        <div className="text-[12.5px] font-bold text-white truncate">
          {active.title}
        </div>
        <div className="text-[11px] text-gray-400 truncate">
          {active.desc}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Screen
        </span>
        <select
          value={currentId}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 pl-2.5 pr-7 rounded-lg border border-white/15 bg-white/10 text-[11.5px] font-semibold text-white focus:outline-none cursor-pointer"
        >
          {SCREENS.map((s) => (
            <option key={s.id} value={s.id} className="text-gray-900 bg-white">
              {s.id} — {s.title.replace(/^C\d+b?\s—\s/, "")}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}