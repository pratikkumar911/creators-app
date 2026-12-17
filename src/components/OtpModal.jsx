import React, { useRef, useState } from "react";
import ErrorText from "./ErrorText";

export default function OtpModal({
  phone,
  otp,
  setOtp,
  onBack,
  onVerifySuccess,
}) {
  const otpRefs = useRef([]);
  const [error, setError] = useState("");

  const isEmpty = otp.join("").trim() === "";
  const isComplete = otp.every((digit) => digit.trim() !== "");

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    if (error) setError("");
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isComplete) return;

    const code = otp.join("");
    // Working OTP: 482916
    if (code !== "482916") {
      setError("That code didn't match. Try again.");
      return;
    }
    setError("");
    onVerifySuccess(code);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-7"
    >
      <button
        type="button"
        onClick={onBack}
        className="text-gray-500 hover:text-gray-800 mb-4 cursor-pointer"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>

      <h3 className="text-[15px] font-semibold text-gray-900 mb-1">
        Enter verification code
      </h3>
      <p className="text-xs text-gray-500 mb-5">
        We sent a 6-digit code to {phone || "+91 98765 43210"}.
      </p>

      <div className="flex justify-between gap-2 mb-1">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (otpRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className={`w-11 h-11 text-center text-sm font-medium border rounded-lg focus:outline-none transition-colors ${
              error
                ? "border-red-500 text-red-600 focus:border-red-500"
                : "border-gray-200 text-gray-800 focus:border-gray-500"
            }`}
          />
        ))}
      </div>

      <ErrorText>{error}</ErrorText>

      {/* Centered resend text */}
      <p className="text-center text-[11px] text-gray-400 mt-3 mb-5">
        Didn't get a code? Resend in 00:30
      </p>

      <button
        type="submit"
        disabled={!isComplete}
        className={`w-full h-10 rounded-lg text-xs font-medium transition-colors ${
          isEmpty || !isComplete
            ? "bg-gray-200/80 text-gray-400 cursor-not-allowed"
            : "bg-[#111318] text-white hover:bg-gray-800 cursor-pointer"
        }`}
      >
        Verify
      </button>
    </form>
  );
}