import React from "react";

export function ResetRequestModal({ email, onBack, onEditEmail, onSendLink }) {
  return (
    <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-7">
      <button
        type="button"
        onClick={onBack}
        className="text-gray-500 hover:text-gray-800 mb-4 cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>

      <div className="bg-[#F1F1F1] rounded-lg px-3.5 h-10 flex items-center justify-between mb-5">
        <span className="text-xs text-gray-700 truncate">{email}</span>
        <button
          type="button"
          onClick={onEditEmail}
          className="text-xs font-semibold text-gray-900 hover:underline shrink-0 ml-2 cursor-pointer"
        >
          Edit
        </button>
      </div>

      <h3 className="text-[15px] font-semibold text-gray-900 mb-1">
        Reset your password
      </h3>
      <p className="text-xs text-gray-500 mb-5">
        We'll send a reset link to the email above.
      </p>

      <button
        type="button"
        onClick={onSendLink}
        className="w-full h-10 rounded-lg text-xs font-medium bg-[#111318] text-white hover:bg-gray-800 cursor-pointer"
      >
        Send Reset Link
      </button>
    </div>
  );
}

export function CheckInboxModal({ email, onBackToLogin, onEditEmail, onResend }) {
  return (
    <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-7">
      <button
        type="button"
        onClick={onBackToLogin}
        className="text-gray-500 hover:text-gray-800 mb-4 cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>

      <div className="bg-[#F1F1F1] rounded-lg px-3.5 h-10 flex items-center justify-between mb-5">
        <span className="text-xs text-gray-700 truncate">{email}</span>
        <button
          type="button"
          onClick={onEditEmail}
          className="text-xs font-semibold text-gray-900 hover:underline shrink-0 ml-2 cursor-pointer"
        >
          Edit
        </button>
      </div>

      <h3 className="text-[15px] font-semibold text-gray-900 mb-1">
        Check your inbox
      </h3>
      <p className="text-xs text-gray-500 mb-5">
        We've sent a password reset link to {email}.
      </p>

      <button
        type="button"
        onClick={onBackToLogin}
        className="w-full h-10 rounded-lg text-xs font-medium bg-[#111318] text-white hover:bg-gray-800 mb-3 cursor-pointer"
      >
        Back to Log In
      </button>

      <p className="text-[11px] text-gray-400">
        Didn't get it?{" "}
        <button
          type="button"
          onClick={onResend}
          className="text-gray-700 font-medium hover:underline cursor-pointer"
        >
          Resend link
        </button>
      </p>
    </div>
  );
}