import React, { useEffect, useState } from "react";
import LandingBackground from "./components/LandingBackground";
import TopMemo from "./components/TopMemo";
import EmailAuthModal from "./components/EmailAuthModal";
import PhoneAuthModal from "./components/PhoneAuthModal";
import LoginPasswordModal from "./components/LoginPasswordModal";
import CreatePasswordModal from "./components/CreatePasswordModal";
import {
  ResetRequestModal,
  CheckInboxModal,
} from "./components/ResetPasswordModals";
import OtpModal from "./components/OtpModal";
import ProfileModal from "./components/ProfileModal";
import CropPhotoModal from "./components/CropPhotoModal";
import UploadFailedModal from "./components/UploadFailedModal";
import DashboardLayout from "./components/DashboardLayout";
import ScreenSwitcherHeader from "./components/ScreenSwitcherHeader";
import BookingsIntro from "./components/BookingsIntro";
import BookingsFansView from "./components/BookingsFansView";
import AvailabilityView from "./components/AvailabilityView";
import UnavailableDaysModal from "./components/UnavailableDaysModal";
import AnyPageNotificationView from "./components/AnyPageNotificationView";
import WebsiteOnboardingView from "./components/WebsiteOnboardingView";

const DASHBOARD_SCREENS = [
  "C0",
  "C1",
  "C23",
  "C36",
  "C32",
  "C49",
  "C48",
  "C50",
  "C5",
  "C25",
  "C26",
  "C26b",
  "C27",
  "C40",
  "C40b",
  "C41",
  "C42",
  "C51",
  "C51b",
];

const AVAILABILITY_SCREENS = [
  "C5",
  "C25",
  "C26",
  "C26b",
  "C40",
  "C40b",
  "C41",
  "C42",
  "C27",
];

const BOOKINGS_FANS_SCREENS = [
  "C1",
  "C23",
  "C36",
  "C32",
  "C49",
  "C48",
  "C50",
];
const NOTIFICATION_SCREENS = ["C51", "C51b"];

export default function App() {
  // URL route state: "/login" or "/dashboards"
  const [pathname, setPathname] = useState(() => {
    const p = window.location.pathname;
    if (p === "/dashboards" || p.startsWith("/dashboards/")) {
      return "/dashboards";
    }
    return "/login";
  });

  // Sync initial screen from URL
  const [screenId, setScreenId] = useState(() => {
    const p = window.location.pathname;
    if (p === "/dashboards" || p.startsWith("/dashboards/")) {
      const params = new URLSearchParams(window.location.search);
      const qScreen = params.get("screen");
      return qScreen && DASHBOARD_SCREENS.includes(qScreen) ? qScreen : "C0";
    }
    return null; // Landing page on /login
  });

  const [isNewAccount, setIsNewAccount] = useState(false);

  // Overlays
  const [cropOpen, setCropOpen] = useState(false);
  const [uploadFailedOpen, setUploadFailedOpen] = useState(false);
  const [unavailableModalOpen, setUnavailableModalOpen] = useState(false);
  const [unavailableDays, setUnavailableDays] = useState([]);

  // Auth input states
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  // Profile states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(null);

  // Navigation helpers
  const navigate = (path, replace = false) => {
    if (replace) {
      window.history.replaceState({}, "", path);
    } else {
      window.history.pushState({}, "", path);
    }
    const base = path.split("?")[0];
    setPathname(base === "/dashboards" ? "/dashboards" : "/login");
  };

  const goToLogin = () => {
    navigate("/login");
    setScreenId(null);
  };

  const goToDashboard = (targetScreen = "C0") => {
    navigate(`/dashboards?screen=${targetScreen}`);
    setScreenId(targetScreen);
    if (targetScreen === "C27") {
      setUnavailableModalOpen(true);
    } else {
      setUnavailableModalOpen(false);
    }
  };

  // Handle browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      if (p === "/dashboards" || p.startsWith("/dashboards/")) {
        setPathname("/dashboards");
        const params = new URLSearchParams(window.location.search);
        const qScreen = params.get("screen");
        setScreenId(
          qScreen && DASHBOARD_SCREENS.includes(qScreen) ? qScreen : "C0"
        );
      } else {
        setPathname("/login");
        setScreenId(null);
        setUnavailableModalOpen(false);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Ensure "/" redirects to "/login" in the URL bar
  useEffect(() => {
    if (window.location.pathname === "/") {
      window.history.replaceState({}, "", "/login");
    }
  }, []);

  const isLanding = screenId === null;
  const isWebsiteOnboarding = screenId === "W1";
  const isDashboard = DASHBOARD_SCREENS.includes(screenId);
  const isAuthScreen = !isLanding && !isWebsiteOnboarding && !isDashboard;

  const isBookingsFansScreen = BOOKINGS_FANS_SCREENS.includes(screenId);
  const isAvailabilityScreen = AVAILABILITY_SCREENS.includes(screenId);
  const isNotificationScreen = NOTIFICATION_SCREENS.includes(screenId);

  // Auth handlers
  const handleEmailSubmit = (validEmail) => {
    const isNew = validEmail.toLowerCase().includes("new");
    setIsNewAccount(isNew);
    setPassword("");
    setScreenId(isNew ? "new-password" : "login-password");
  };

  const handlePhoneSubmit = () => {
    setIsNewAccount(true);
    setOtp(["", "", "", "", "", ""]);
    setScreenId("otp");
  };

  // Existing account login -> navigates to /dashboards
  const handleLoginSuccess = () => {
    setIsNewAccount(false);
    goToDashboard("C0");
  };

  // New account creation -> Profile -> Website onboarding
  const handleCreateSuccess = () => {
    setIsNewAccount(true);
    setScreenId("profile");
  };

  const handleOtpSuccess = () => {
    setIsNewAccount(true);
    setScreenId("profile");
  };

  const handleProfileSuccess = () => {
    if (isNewAccount) {
      setScreenId("W1");
    } else {
      goToDashboard("C0");
    }
  };

  const handleScreenChange = (newId) => {
    setScreenId(newId);
    window.history.replaceState({}, "", `/dashboards?screen=${newId}`);
    setPathname("/dashboards");
    if (newId === "C27") {
      setUnavailableModalOpen(true);
    } else {
      setUnavailableModalOpen(false);
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-[#F8F9FA] font-['Geist',sans-serif] text-gray-900">
      {/* ================= NEW ACCOUNT WEBSITE ONBOARDING (No Switcher Header) ================= */}
      {isWebsiteOnboarding && (
        <div className="flex-1 min-h-0 w-full overflow-y-auto bg-[#FAFAFA]">
          <WebsiteOnboardingView
            onSkipToDashboard={() => goToDashboard("C0")}
          />
        </div>
      )}

      {/* ================= /dashboards ROUTE ================= */}
      {isDashboard && pathname === "/dashboards" && (
        <>
          <ScreenSwitcherHeader
            currentId={screenId}
            onChange={handleScreenChange}
          />

          <div className="flex-1 min-h-0 w-full overflow-hidden relative bg-[#0F0F12]">
            <div className="h-full w-full overflow-hidden">
              <DashboardLayout
                activeNav="bookings"
                onBackToLogin={goToLogin}
                onNavigate={(navId) => {
                  if (navId === "home") handleScreenChange("C51");
                  if (navId === "bookings") handleScreenChange("C0");
                }}
              >
                {screenId === "C0" && (
                  <BookingsIntro
                    onSetupBookings={() => handleScreenChange("C5")}
                  />
                )}

                {isBookingsFansScreen && (
                  <BookingsFansView
                    mode={screenId}
                    onManageAvailability={() => handleScreenChange("C5")}
                    onScreenChange={(id) => handleScreenChange(id)}
                  />
                )}

                {isAvailabilityScreen && (
                  <AvailabilityView
                    key={screenId}
                    screenId={screenId}
                    onBackToBookings={() => handleScreenChange("C0")}
                    onScreenChange={(id) => handleScreenChange(id)}
                    unavailableDays={unavailableDays}
                    onOpenUnavailableModal={() =>
                      setUnavailableModalOpen(true)
                    }
                  />
                )}

                {isNotificationScreen && (
                  <AnyPageNotificationView mode={screenId} />
                )}
              </DashboardLayout>
            </div>
          </div>
        </>
      )}

      {/* ================= /login ROUTE (Landing + Auth Flow) ================= */}
      {(isLanding || isAuthScreen) && pathname === "/login" && (
        <>
          <div className="flex-1 min-h-0 w-full overflow-y-auto relative">
            <LandingBackground
              isModalOpen={isAuthScreen}
              onOpenAuth={() => setScreenId("email-auth")}
              onOpenDashboard={() => goToDashboard("C0")}
            />
          </div>

          {isAuthScreen && (
            <TopMemo
              showProfileAction={screenId === "profile"}
              onOpenUploadFailed={() => setUploadFailedOpen(true)}
            />
          )}

          {isAuthScreen && (
            <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
              {screenId === "email-auth" && (
                <EmailAuthModal
                  email={email}
                  setEmail={setEmail}
                  onSwitchToPhone={() => setScreenId("phone-auth")}
                  onSubmitEmail={handleEmailSubmit}
                />
              )}

              {screenId === "phone-auth" && (
                <PhoneAuthModal
                  phone={phone}
                  setPhone={setPhone}
                  onSwitchToEmail={() => setScreenId("email-auth")}
                  onSubmitPhone={handlePhoneSubmit}
                />
              )}

              {screenId === "login-password" && (
                <LoginPasswordModal
                  email={email || "aanya@example.com"}
                  password={password}
                  setPassword={setPassword}
                  onBack={() => setScreenId("email-auth")}
                  onEditEmail={() => setScreenId("email-auth")}
                  onForgotPassword={() => setScreenId("check-inbox")}
                  onLoginSuccess={handleLoginSuccess}
                />
              )}

              {screenId === "new-password" && (
                <CreatePasswordModal
                  email={email || "new.creator@example.com"}
                  password={password}
                  setPassword={setPassword}
                  onBack={() => setScreenId("email-auth")}
                  onEditEmail={() => setScreenId("email-auth")}
                  onCreateSuccess={handleCreateSuccess}
                />
              )}

              {screenId === "check-inbox" && (
                <CheckInboxModal
                  email={email || "aanya@example.com"}
                  onBackToLogin={() => setScreenId("login-password")}
                  onEditEmail={() => setScreenId("email-auth")}
                  onResend={() => setScreenId("reset-request")}
                />
              )}

              {screenId === "reset-request" && (
                <ResetRequestModal
                  email={email || "aanya@example.com"}
                  onBack={() => setScreenId("check-inbox")}
                  onEditEmail={() => setScreenId("email-auth")}
                  onSendLink={() => setScreenId("check-inbox")}
                />
              )}

              {screenId === "otp" && (
                <OtpModal
                  phone={phone || "+91 98765 43210"}
                  otp={otp}
                  setOtp={setOtp}
                  onBack={() => setScreenId("phone-auth")}
                  onVerifySuccess={handleOtpSuccess}
                />
              )}

              {screenId === "profile" && (
                <ProfileModal
                  firstName={firstName}
                  setFirstName={setFirstName}
                  lastName={lastName}
                  setLastName={setLastName}
                  username={username}
                  setUsername={setUsername}
                  avatarUrl={avatarUrl}
                  setAvatarUrl={setAvatarUrl}
                  onOpenCrop={() => setCropOpen(true)}
                  onUploadFailed={() => setUploadFailedOpen(true)}
                  onProfileSuccess={handleProfileSuccess}
                />
              )}
            </div>
          )}
        </>
      )}

      {/* ================= OVERLAYS ================= */}
      {cropOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <CropPhotoModal
            avatarUrl={avatarUrl}
            onCancel={() => setCropOpen(false)}
            onSave={() => setCropOpen(false)}
          />
        </div>
      )}

      {uploadFailedOpen && (
        <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <UploadFailedModal
            onClose={() => setUploadFailedOpen(false)}
            onRetry={() => {
              setUploadFailedOpen(false);
              const fileInput = document.querySelector('input[type="file"]');
              fileInput?.click();
            }}
          />
        </div>
      )}

      {unavailableModalOpen && (
        <div className="fixed top-[52px] left-0 right-0 bottom-0 z-40 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4">
          <UnavailableDaysModal
            onClose={() => {
              setUnavailableModalOpen(false);
              if (screenId === "C27") handleScreenChange("C5");
            }}
            onAddDays={({ selected, note }) => {
              setUnavailableDays((prev) => [...prev, { selected, note }]);
              setUnavailableModalOpen(false);
              if (screenId === "C27") handleScreenChange("C5");
            }}
          />
        </div>
      )}
    </div>
  );
}