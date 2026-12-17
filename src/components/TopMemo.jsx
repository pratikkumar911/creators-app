import React from "react";

export default function TopMemo({ showProfileAction, onOpenUploadFailed }) {
  const items = [
    { key: "existingEmail", label: "Email (Existing Account)", value: "aanya@example.com" },
    { key: "newEmail", label: "Email (New Account)", value: "new.creator@example.com" },
    { key: "existingPass", label: "Password (Existing Account)", value: "password123" },
    { key: "newPass", label: "Password (New Account)", value: "Password123!" },
    { key: "otp", label: "OTP", value: "482916" },
  ];

  return (
    <aside className="fixed top-4 right-4 z-50 w-64 bg-white/95 backdrop-blur border border-gray-200 rounded-xl shadow-md p-3.5 text-xs select-text">
      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 border-b border-gray-100 pb-1 select-none">
        Working Credentials Memo
      </div>

      <div className="space-y-2 font-mono text-[11px] text-gray-800">
        {items.map((item) => (
          <div key={item.key}>
            <span className="text-gray-400 font-sans text-[10px] block select-none">
              {item.label}
            </span>
            <span className="select-text">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Shown ONLY on Profile Completion stage */}
      {showProfileAction && (
        <div className="mt-3 pt-3 border-t border-gray-100 select-none">
          <button
            type="button"
            onClick={onOpenUploadFailed}
            className="w-full h-8 rounded-lg bg-[#111318] text-white text-[11px] font-medium hover:bg-gray-800 cursor-pointer transition-colors"
          >
            Test Upload Failed
          </button>
        </div>
      )}
    </aside>
  );
}