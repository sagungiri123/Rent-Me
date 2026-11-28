import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { VALLEY_ASSETS } from "../types";

export function AuthView({ mode, onSwitchMode, onSuccess, onNotify }) {
  const { login, register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [phone, setPhone] = useState("");
  const [collegeName, setCollegeName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (mode === "login") {
        const user = await login(email, password);
        onNotify(`Welcome back, ${user.name}.`, "success");
        onSuccess(user.role);
      } else {
        const user = await register({
          name,
          email,
          password,
          role,
          phone,
          collegeName: role === "student" ? collegeName : undefined,
        });
        onNotify(`Account created for ${user.name}.`, "success");
        onSuccess(user.role);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative isolate min-h-[calc(100vh-4.5rem)] flex items-center py-14 px-4 sm:px-6 lg:px-8 overflow-hidden bg-slate-950">
      {/* Blurred Mountain Background & Contrast Dimming Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/hero-mountains.jpg"
          alt="Himalayan mountain background"
          className="w-full h-full object-cover object-center filter blur-[4px] scale-105"
        />
        {/* Dark overlay so the card and inputs stand out with crisp contrast */}
        <div className="absolute inset-0 bg-slate-950/65" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#1C1B1A]/95 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden items-stretch shadow-[0_32px_70px_-20px_rgba(0,0,0,0.7)]">
          {/* Left Editorial Photo */}
          <div className="hidden lg:block lg:col-span-5 relative min-h-[540px] border-r border-[#333333]">
            <img
              src={VALLEY_ASSETS.rooftopSunset}
              alt="Sunset over Kathmandu Valley from a rooftop terrace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B1A] via-[#1C1B1A]/35 to-transparent flex flex-col justify-end p-8 text-white space-y-2.5">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E86A4D]">
                Kathmandu Valley Housing
              </p>
              <h2 className="font-display text-2xl sm:text-[1.75rem] font-medium leading-snug">
                Verified landlords and direct student inquiries—{" "}
                <em className="italic font-normal text-[#E86A4D]">no brokers.</em>
              </h2>
            </div>
          </div>

          {/* Right Matte Charcoal Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-7">
            <div className="space-y-2.5">
              <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-white">
                {mode === "login" ? (
                  <>
                    Sign in to <em className="italic font-normal text-[#E86A4D]">RentMe</em>
                  </>
                ) : (
                  <>
                    Create your <em className="italic font-normal text-[#E86A4D]">RentMe</em> account
                  </>
                )}
              </h1>
              <p className="text-sm text-[#B4BECE]">
                {mode === "login"
                  ? "Access your saved rooms, listing manager, or verification profile."
                  : "Join hundreds of students and property owners across Kathmandu, Lalitpur, and Bhaktapur."}
              </p>
            </div>

            {/* Role Segmented Selector (Registration only) */}
            {mode === "register" && (
              <div className="space-y-2">
                <label className="block text-xs font-medium text-[#C5CDD9]">I am joining as a</label>
                <div className="grid grid-cols-2 p-1 bg-[#121110] border border-[#333333] rounded-xl gap-1">
                  <button
                    type="button"
                    onClick={() => setRole("student")}
                    className={`py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      role === "student"
                        ? "bg-[#E86A4D] text-white shadow-sm"
                        : "text-[#B4BECE] hover:text-white"
                    }`}
                  >
                    Student / Room Seeker
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("owner")}
                    className={`py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                      role === "owner"
                        ? "bg-[#E86A4D] text-white shadow-sm"
                        : "text-[#B4BECE] hover:text-white"
                    }`}
                  >
                    Property Owner / Landlord
                  </button>
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="bg-[#2A1815] border border-[#B8452C]/50 text-[#FCA5A5] text-xs px-4 py-3 rounded-xl"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-medium text-[#C5CDD9] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    maxLength={50}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aayush Shrestha"
                    className="w-full h-11 px-4 text-sm bg-[#121110] border border-[#333333] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#E86A4D]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-medium text-[#C5CDD9] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-11 px-4 text-sm bg-[#121110] border border-[#333333] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#E86A4D]"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-medium text-[#C5CDD9] mb-1.5"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={8}
                  maxLength={128}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters (1 letter, 1 number)"
                  className="w-full h-11 px-4 text-sm bg-[#121110] border border-[#333333] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#E86A4D]"
                />
              </div>

              {mode === "register" && (
                <>
                  <div>
                    <label
                      htmlFor="auth-phone"
                      className="block text-xs font-medium text-[#C5CDD9] mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="auth-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+977-98XXXXXXXX"
                      className="w-full h-11 px-4 text-sm bg-[#121110] border border-[#333333] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#E86A4D]"
                    />
                  </div>

                  {role === "student" && (
                    <div>
                      <label
                        htmlFor="auth-college"
                        className="block text-xs font-medium text-[#C5CDD9] mb-1.5"
                      >
                        College / University (Optional)
                      </label>
                      <input
                        id="auth-college"
                        type="text"
                        value={collegeName}
                        onChange={(e) => setCollegeName(e.target.value)}
                        placeholder="e.g. Pulchowk Engineering Campus, TU"
                        className="w-full h-11 px-4 text-sm bg-[#121110] border border-[#333333] rounded-xl text-white placeholder-[#71717A] focus:outline-none focus:border-[#E86A4D]"
                      />
                    </div>
                  )}
                </>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 text-sm font-medium text-white bg-[#E86A4D] hover:bg-[#D5583B] rounded-full transition-colors shadow-[0_10px_24px_-10px_rgba(232,106,77,0.7)] disabled:opacity-60 cursor-pointer"
              >
                {submitting
                  ? "Verifying details..."
                  : mode === "login"
                    ? "Sign In"
                    : "Create Account"}
              </button>
            </form>

            <div className="pt-2 border-t border-[#2B2A28] flex items-center justify-between text-xs text-[#B4BECE]">
              <span>
                {mode === "login" ? "Don't have an account yet?" : "Already have an account?"}
              </span>
              <button
                type="button"
                onClick={() => onSwitchMode(mode === "login" ? "register" : "login")}
                className="text-[#E86A4D] hover:underline font-medium cursor-pointer"
              >
                {mode === "login" ? "Register now" : "Sign in instead"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
