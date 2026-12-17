import React, { useState } from "react";
import ErrorText from "./ErrorText";

export default function LoginPasswordModal({
  email,
  password,
  setPassword,
  onBack,
  onEditEmail,
  onForgotPassword,
  onLoginSuccess,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const isEmpty = password.trim() === "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEmpty) return;

    // Working password: password123
    if (password !== "password123") {
      setError("Incorrect password. Try again or reset it.");
      return;
    }
    setError("");
    onLoginSuccess();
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
        Enter your password
      </h3>
      <p className="text-xs text-gray-500 mb-4">
        Welcome back! Enter your password to continue.
      </p>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError("");
          }}
          placeholder="Enter your password"
          className={`w-full h-10 px-3 pr-10 text-xs border rounded-lg focus:outline-none text-gray-800 placeholder-gray-400 ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-200 focus:border-gray-400"
          }`}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>

      <ErrorText>{error}</ErrorText>

      <div className="flex justify-end mt-2 mb-4">
        <button
          type="button"
          onClick={onForgotPassword}
          className="text-xs font-medium text-gray-900 hover:underline cursor-pointer"
        >
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isEmpty}
        className={`w-full h-10 rounded-lg text-xs font-medium transition-colors ${
          isEmpty
            ? "bg-gray-200/80 text-gray-400 cursor-not-allowed"
            : "bg-[#111318] text-white hover:bg-gray-800 cursor-pointer"
        }`}
      >
        Log In
      </button>
    </form>
  );
}