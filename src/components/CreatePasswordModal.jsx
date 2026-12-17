import React, { useState } from "react";
import ErrorText from "./ErrorText";

export default function CreatePasswordModal({
  email,
  password,
  setPassword,
  onBack,
  onEditEmail,
  onCreateSuccess,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Check 8+ chars, letter, number, symbol
  const isStrongPassword = (val) =>
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(val);

  const valid = isStrongPassword(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) {
      setError(
        "Password must be 8+ characters and include a letter, a number, and a symbol."
      );
      return;
    }
    setError("");
    onCreateSuccess();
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
        className="text-gray-500 hover:text-gray-800 mb-4"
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
          className="text-xs font-semibold text-gray-900 hover:underline shrink-0 ml-2"
        >
          Edit
        </button>
      </div>

      <h3 className="text-[15px] font-semibold text-gray-900 mb-1">
        Create a password
      </h3>
      <p className="text-xs text-gray-500 mb-4">
        You're creating a new Creators.app account.
      </p>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) setError("");
          }}
          placeholder="Create a password"
          className={`w-full h-10 px-3 pr-10 text-xs border rounded-lg focus:outline-none text-gray-800 placeholder-gray-400 ${
            error || (password.length > 0 && !valid)
              ? "border-red-500 focus:border-red-500"
              : "border-gray-200 focus:border-gray-400"
          }`}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>

      {error || (password.length > 0 && !valid) ? (
        <ErrorText>
          {error ||
            "Password must be 8+ characters and include a letter, a number, and a symbol."}
        </ErrorText>
      ) : (
        <p className="text-[11px] text-gray-400 mt-2">
          Use 8+ characters with a mix of letters, numbers & symbols.
        </p>
      )}

      <button
        type="submit"
        disabled={!valid}
        className={`w-full h-10 mt-4 rounded-lg text-xs font-medium transition-colors ${
          valid
            ? "bg-[#111318] text-white hover:bg-gray-800"
            : "bg-gray-200/80 text-gray-400 cursor-not-allowed"
        }`}
      >
        Create Account
      </button>
    </form>
  );
}