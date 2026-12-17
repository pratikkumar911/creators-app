import React from "react";

export default function UploadFailedModal({ onRetry, onClose }) {
  return (
    <div className="w-full max-w-[350px] bg-white rounded-2xl shadow-[0_16px_50px_rgba(0,0,0,0.18)] border border-gray-100 p-6">
      <h3 className="text-center text-[15px] font-bold text-gray-900 mb-1">
        Upload failed
      </h3>
      <p className="text-center text-[11px] text-gray-500 mb-4">
        Check your connection and try again.
      </p>

      {/* Creamy placeholder box */}
      <div className="w-full h-60 bg-[#F3F1ED] rounded-xl flex flex-col items-center justify-center mb-5">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mb-2 shadow-sm">
          <svg
            className="w-4 h-4 text-gray-800"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
            />
          </svg>
        </div>
        <span className="text-[11px] font-medium text-gray-700">
          Upload failed
        </span>
      </div>

      {/* Footer actions */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 h-9 rounded-lg text-xs font-medium text-gray-600 hover:text-gray-900 cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onRetry}
          className="flex-[1.3] h-9 rounded-lg text-xs font-medium bg-[#111318] text-white hover:bg-gray-800 cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}