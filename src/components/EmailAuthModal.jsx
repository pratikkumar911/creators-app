import React, { useState } from "react";
import ErrorText from "./ErrorText";

export default function EmailAuthModal({
  email,
  setEmail,
  onSwitchToPhone,
  onSubmitEmail,
}) {
  const [error, setError] = useState("");

  const isEmpty = email.trim() === "";
  const isFormValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmpty) return;

    if (!isFormValid) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    onSubmitEmail(email.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-7"
    >
      <div className="flex justify-center mb-4">
        <div
          className="w-14 h-14 rounded-full"
          style={{
            backgroundImage: "radial-gradient(#d1d5db 1.5px, transparent 1.5px)",
            backgroundSize: "6px 6px",
            backgroundColor: "#f3f4f6",
          }}
        />
      </div>

      <h2 className="text-center text-[18px] font-semibold text-gray-900 mb-1">
        Welcome to Creators.app
      </h2>
      <p className="text-center text-xs text-gray-500 mb-6">
        Please sign in or sign up below.
      </p>

      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-medium text-gray-700">Email</label>
        <button
          type="button"
          onClick={onSwitchToPhone}
          className="text-xs font-medium text-gray-600 flex items-center gap-1.5 hover:text-gray-900 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <line x1="12" y1="18" x2="12.01" y2="18" />
          </svg>
          Use Mobile Number
        </button>
      </div>

      <input
        type="text"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError("");
        }}
        placeholder="you@email.com"
        className={`w-full h-10 px-3 text-xs border rounded-lg focus:outline-none text-gray-800 placeholder-gray-400 transition-colors ${
          error
            ? "border-red-500 focus:border-red-500"
            : "border-gray-200 focus:border-gray-400"
        }`}
      />

      <ErrorText>{error}</ErrorText>

      <button
        type="submit"
        disabled={isEmpty}
        className={`w-full h-10 mt-3 rounded-lg text-xs font-medium transition-colors ${
          isEmpty
            ? "bg-gray-200/80 text-gray-400 cursor-not-allowed"
            : "bg-[#111318] text-white hover:bg-gray-800 cursor-pointer"
        }`}
      >
        Continue with Email
      </button>

      <div className="my-5 border-t border-gray-100" />

      <div className="space-y-2.5">
        {/* Creamy off-white Google button */}
        <button
          type="button"
          className="w-full h-10 bg-[#F9F9F7] border border-gray-200 rounded-lg flex items-center justify-center gap-2 text-xs font-medium text-gray-700 cursor-default"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
            <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
          </svg>
          Sign in with Google
        </button>

        {/* Creamy off-white Apple button */}
        <button
          type="button"
          className="w-full h-10 bg-[#F9F9F7] border border-gray-200 rounded-lg flex items-center justify-center gap-2 text-xs font-medium text-gray-700 cursor-default"
        >
          <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          Sign in with Apple
        </button>
      </div>
    </form>
  );
}