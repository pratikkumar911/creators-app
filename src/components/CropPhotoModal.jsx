import React, { useState } from "react";

export default function CropPhotoModal({ avatarUrl, onCancel, onSave }) {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="w-full max-w-[360px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6">
      <h3 className="text-center text-[17px] font-semibold text-gray-900 mb-1">
        Crop your photo
      </h3>
      <p className="text-center text-[11px] text-gray-500 mb-4">
        For best results, use a PNG or JPG image at least 300 × 300px.
      </p>

      <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4 bg-gray-900 flex items-center justify-center">
        <img
          src={avatarUrl}
          alt="Crop preview"
          style={{ transform: `scale(${zoom})` }}
          className="w-full h-full object-contain transition-transform duration-150"
        />
        {/* Circular crop mask */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-44 h-44 rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
        </div>
      </div>

      <div className="flex items-center gap-3 mb-5 text-gray-400">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <input
          type="range"
          min="1"
          max="2.5"
          step="0.05"
          value={zoom}
          onChange={(e) => setZoom(parseFloat(e.target.value))}
          className="flex-1 accent-gray-600 h-1 bg-gray-200 rounded-lg"
        />
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 h-10 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onSave}
          className="flex-1 h-10 rounded-lg text-xs font-medium bg-[#111318] text-white hover:bg-gray-800"
        >
          Save Photo
        </button>
      </div>
    </div>
  );
}