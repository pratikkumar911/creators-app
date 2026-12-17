import React, { useRef, useState } from "react";
import ErrorText from "./ErrorText";

const TAKEN_USERNAMES = ["aanya", "admin", "creator"];

export default function ProfileModal({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  username,
  setUsername,
  avatarUrl,
  setAvatarUrl,
  onOpenCrop,
  onProfileSuccess,
}) {
  const fileInputRef = useRef(null);
  const [usernameError, setUsernameError] = useState("");
  const [photoError, setPhotoError] = useState("");

  const usernameTaken = TAKEN_USERNAMES.includes(username.trim().toLowerCase());
  const missingPhoto = !avatarUrl;
  const isProfileComplete =
    !missingPhoto &&
    !usernameTaken &&
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    username.trim() !== "";

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (!validTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setPhotoError("This file is too large. Please use a PNG or JPG under 5MB.");
      return;
    }

    setPhotoError("");
    const url = URL.createObjectURL(file);
    setAvatarUrl(url);
    onOpenCrop();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let hasError = false;

    if (missingPhoto) {
      setPhotoError("A profile photo is required");
      hasError = true;
    }

    if (usernameTaken) {
      setUsernameError("This username is already taken.");
      hasError = true;
    }

    if (hasError) return;

    onProfileSuccess({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
    });
  };

  const suggestions = ["aanya.kapoor", "aanya_k", "itsaanya"];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full max-w-[400px] bg-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-100 p-7"
    >
      <h2 className="text-center text-[20px] font-bold text-gray-900 mb-1">
        Complete your profile
      </h2>
      <p className="text-center text-xs text-gray-500 mb-5">
        This is how fans will see you.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex flex-col items-center mb-4">
        <div className="relative">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Avatar"
              className={`w-16 h-16 rounded-full object-cover ${
                photoError ? "ring-2 ring-red-500" : ""
              }`}
            />
          ) : (
            <div
              className={`w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 ${
                photoError ? "border-2 border-red-500" : ""
              }`}
            >
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          )}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-5 h-5 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs absolute -bottom-0.5 -right-0.5 border-2 border-white cursor-pointer"
          >
            +
          </button>
        </div>

        {photoError && (
          <ErrorText className="justify-center text-center">
            {photoError}
          </ErrorText>
        )}

        {avatarUrl && !photoError && (
          <button
            type="button"
            onClick={() => onOpenCrop()}
            className="text-[11px] text-gray-500 underline mt-1.5 cursor-pointer"
          >
            Replace Photo
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-[11px] font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            className="w-full h-10 px-3 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 text-gray-800 placeholder-gray-400"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            className="w-full h-10 px-3 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 text-gray-800 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="mb-2">
        <label className="block text-[11px] font-medium text-gray-700 mb-1">
          Username
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value.replace(/\s+/g, ""));
            if (usernameError) setUsernameError("");
          }}
          placeholder="Choose a username"
          className={`w-full h-10 px-3 text-xs border rounded-lg focus:outline-none text-gray-800 placeholder-gray-400 ${
            usernameTaken || usernameError
              ? "border-red-500 focus:border-red-500"
              : "border-gray-200 focus:border-gray-400"
          }`}
        />

        {usernameTaken && (
          <>
            <ErrorText>This username is already taken.</ErrorText>
            <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-gray-500 flex-wrap">
              <span>Try:</span>
              {suggestions.map((sug) => (
                <button
                  key={sug}
                  type="button"
                  onClick={() => {
                    setUsername(sug);
                    setUsernameError("");
                  }}
                  className="px-2 py-0.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>
          </>
        )}
        {!usernameTaken && usernameError && <ErrorText>{usernameError}</ErrorText>}
      </div>

      <p className="text-center text-[11px] text-gray-400 mt-3 mb-5">
        creators.app/{username || "username"}
      </p>

      {/* Continue Button: Purple (#4F46E5) when active/complete, gray when missing photo */}
      <button
        type="submit"
        className={`w-full h-10 rounded-lg text-xs font-medium transition-colors ${
          isProfileComplete
            ? "bg-[#4F46E5] text-white hover:bg-[#4338CA] cursor-pointer"
            : "bg-[#8b8d94] text-white cursor-not-allowed"
        }`}
      >
        Continue
      </button>
    </form>
  );
}