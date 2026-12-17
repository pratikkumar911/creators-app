import React, { useState } from "react";
import ErrorText from "./ErrorText";

export default function PhoneAuthModal({
  phone,
  setPhone,
  onSwitchToEmail,
  onSubmitPhone,
}) {
  const [error, setError] = useState("");

  const isEmpty = phone.trim() === "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmpty) return;

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a valid mobile number.");
      return;
    }
    setError("");
    onSubmitPhone(phone);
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
        <label className="text-xs font-medium text-gray-700">Mobile number</label>
        <button
          type="button"
          onClick={onSwitchToEmail}
          className="text-xs font-medium text-gray-600 flex items-center gap-1.5 hover:text-gray-900 cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 6l-10 7L2 6" />
          </svg>
          Use Email
        </button>
      </div>

      <input
        type="tel"
        value={phone}
        onChange={(e) => {
          setPhone(e.target.value);
          if (error) setError("");
        }}
        placeholder="+91 00000 00000"
        className={`w-full h-10 px-3 text-xs border rounded-lg focus:outline-none text-gray-800 placeholder-gray-500 transition-colors ${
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
        Send Code
      </button>
    </form>
  );
}