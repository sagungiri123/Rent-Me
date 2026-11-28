import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Navbar({ currentPath, onNavigate, onSelectDistrict }) {
  const { user, savedIds } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAuthPage = currentPath === "/login" || currentPath === "/register";

  const handleNav = (path) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  const handleDistrictNav = (district) => {
    setMobileOpen(false);
    onSelectDistrict(district);
  };

  const linkClass = (active) =>
    `text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 border-b transition-colors ${
      isAuthPage
        ? active
          ? "text-white border-[#E86A4D]"
          : "text-white/75 border-transparent hover:text-white hover:border-white/40"
        : active
          ? "text-[#1A1A1A] border-[#E86A4D]"
          : "text-[#666666] border-transparent hover:text-[#1A1A1A] hover:border-[#EAE6E0]"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors ${
        isAuthPage
          ? "bg-slate-950/85 border-white/10"
          : "bg-[#FFFFFF]/95 border-[#EAE6E0]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav("/")}
          className={`font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer ${
            isAuthPage ? "text-white" : "text-[#1A1A1A]"
          }`}
        >
          RentMe
        </button>

        {/* Zone 2: 4–5 Clean Single-Line Nav Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleNav("/")}
            className={`${linkClass(currentPath === "/")} cursor-pointer`}
          >
            Explore
          </button>

          {!user && (
            <>
              <button
                type="button"
                onClick={() => handleDistrictNav("Kathmandu")}
                className={`${linkClass(false)} cursor-pointer`}
              >
                Kathmandu
              </button>
              <button
                type="button"
                onClick={() => handleDistrictNav("Lalitpur")}
                className={`${linkClass(false)} cursor-pointer`}
              >
                Lalitpur
              </button>
              <button
                type="button"
                onClick={() => handleDistrictNav("Bhaktapur")}
                className={`${linkClass(false)} cursor-pointer`}
              >
                Bhaktapur
              </button>
              <button
                type="button"
                onClick={() => handleNav("/register")}
                className={`${linkClass(currentPath === "/register")} cursor-pointer`}
              >
                For Owners
              </button>
            </>
          )}

          {user?.role === "student" && (
            <>
              <button
                type="button"
                onClick={() => handleDistrictNav("Kathmandu")}
                className={`${linkClass(false)} cursor-pointer`}
              >
                Kathmandu
              </button>
              <button
                type="button"
                onClick={() => handleDistrictNav("Lalitpur")}
                className={`${linkClass(false)} cursor-pointer`}
              >
                Lalitpur
              </button>
              <button
                type="button"
                onClick={() => handleDistrictNav("Bhaktapur")}
                className={`${linkClass(false)} cursor-pointer`}
              >
                Bhaktapur
              </button>
              <button
                type="button"
                onClick={() => handleNav("/saved")}
                className={`${linkClass(currentPath === "/saved")} inline-flex items-center gap-2 cursor-pointer`}
              >
                <span>Saved</span>
                {savedIds.size > 0 && (
                  <span className="px-2 py-0.5 text-[0.68rem] font-semibold bg-[#E86A4D] text-white rounded-full">
                    {savedIds.size}
                  </span>
                )}
              </button>
            </>
          )}

          {user?.role === "owner" && (
            <button
              type="button"
              onClick={() => handleNav("/owner")}
              className={`${linkClass(currentPath === "/owner")} cursor-pointer`}
            >
              My Listings & Hub
            </button>
          )}

          {user?.role === "admin" && (
            <button
              type="button"
              onClick={() => handleNav("/admin")}
              className={`${linkClass(currentPath === "/admin")} cursor-pointer`}
            >
              Admin Console
            </button>
          )}
        </nav>

        {/* Zone 3: Direct User Action */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <button
              type="button"
              onClick={() => handleNav("/profile")}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-full transition-colors cursor-pointer ${
                isAuthPage
                  ? "bg-white/10 text-white border-white/20 hover:bg-white/20"
                  : currentPath === "/profile"
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                    : "bg-[#F7F5F2] text-[#1A1A1A] border-[#EAE6E0] hover:bg-[#EFECE6]"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#15803D]" aria-hidden="true" />
              <span className="max-w-[130px] truncate">{user.name}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleNav("/login")}
                className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  isAuthPage
                    ? "text-white/80 hover:text-white"
                    : "text-[#666666] hover:text-[#1A1A1A]"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleNav("/register")}
                className="px-5 py-2 text-sm font-medium text-white bg-[#E86A4D] hover:bg-[#D5583B] rounded-full transition-colors shadow-[0_6px_16px_-4px_rgba(232,106,77,0.5)] cursor-pointer"
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`p-2 rounded-xl transition-colors ${
              isAuthPage
                ? "text-white hover:bg-white/10"
                : "text-[#1A1A1A] hover:bg-[#F7F5F2]"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-5 py-6 space-y-4 animate-in slide-in-from-top-2 duration-150 ${
            isAuthPage ? "bg-slate-950 border-white/10" : "bg-[#FFFFFF] border-[#EAE6E0]"
          }`}
        >
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNav("/")}
              className={`text-left text-sm font-medium py-1.5 ${
                currentPath === "/"
                  ? "text-[#E86A4D]"
                  : isAuthPage
                    ? "text-white"
                    : "text-[#1A1A1A]"
              }`}
            >
              Explore
            </button>
            <button
              type="button"
              onClick={() => handleDistrictNav("Kathmandu")}
              className={`text-left text-sm font-medium py-1.5 ${
                isAuthPage ? "text-white/80" : "text-[#666666]"
              }`}
            >
              Kathmandu Rooms
            </button>
            <button
              type="button"
              onClick={() => handleDistrictNav("Lalitpur")}
              className={`text-left text-sm font-medium py-1.5 ${
                isAuthPage ? "text-white/80" : "text-[#666666]"
              }`}
            >
              Lalitpur Rooms
            </button>
            <button
              type="button"
              onClick={() => handleDistrictNav("Bhaktapur")}
              className={`text-left text-sm font-medium py-1.5 ${
                isAuthPage ? "text-white/80" : "text-[#666666]"
              }`}
            >
              Bhaktapur Rooms
            </button>

            {user?.role === "student" && (
              <button
                type="button"
                onClick={() => handleNav("/saved")}
                className={`text-left text-sm font-medium py-1.5 flex items-center justify-between ${
                  currentPath === "/saved"
                    ? "text-[#E86A4D]"
                    : isAuthPage
                      ? "text-white"
                      : "text-[#1A1A1A]"
                }`}
              >
                <span>Saved Rooms</span>
                {savedIds.size > 0 && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-[#E86A4D] text-white rounded-full">
                    {savedIds.size}
                  </span>
                )}
              </button>
            )}

            {user?.role === "owner" && (
              <button
                type="button"
                onClick={() => handleNav("/owner")}
                className={`text-left text-sm font-medium py-1.5 ${
                  currentPath === "/owner"
                    ? "text-[#E86A4D]"
                    : isAuthPage
                      ? "text-white"
                      : "text-[#1A1A1A]"
                }`}
              >
                Owner Hub
              </button>
            )}

            {user?.role === "admin" && (
              <button
                type="button"
                onClick={() => handleNav("/admin")}
                className={`text-left text-sm font-medium py-1.5 ${
                  currentPath === "/admin"
                    ? "text-[#E86A4D]"
                    : isAuthPage
                      ? "text-white"
                      : "text-[#1A1A1A]"
                }`}
              >
                Admin Console
              </button>
            )}
          </div>

          <div
            className={`pt-4 border-t flex flex-col gap-2.5 ${
              isAuthPage ? "border-white/10" : "border-[#EAE6E0]"
            }`}
          >
            {user ? (
              <button
                type="button"
                onClick={() => handleNav("/profile")}
                className="w-full text-center py-2.5 px-4 text-sm font-medium text-white bg-[#1A1A1A] rounded-full"
              >
                My Account ({user.name})
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNav("/login")}
                  className={`w-full text-center py-2.5 px-4 text-sm font-medium rounded-full border ${
                    isAuthPage
                      ? "text-white border-white/20 bg-white/5"
                      : "text-[#1A1A1A] border-[#EAE6E0] bg-[#F7F5F2]"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => handleNav("/register")}
                  className="w-full text-center py-2.5 px-4 text-sm font-medium text-white bg-[#E86A4D] hover:bg-[#D5583B] rounded-full transition-colors"
                >
                  Create Account
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
