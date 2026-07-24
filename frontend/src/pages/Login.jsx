import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "../components/Icon";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aucun backend : on simule simplement une connexion réussie.
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#f2f5f9]">
      {/* Éléments d'ambiance en arrière-plan */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-fixed-dim floating-bg-element animate-pulse" />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-surface-container-high floating-bg-element"
        style={{ animationDelay: "2s" }}
      />

      <main className="w-full max-w-[440px] z-10">
        <div className="bg-surface-container-lowest login-card rounded-xl overflow-hidden p-8 md:p-10 border border-outline-variant/30">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg mb-4">
              <Icon name="monitor_heart" size={28} className="text-on-primary" />
            </div>
            <h1 className="font-headline-md text-headline-md text-primary tracking-tight">
              PeoplePulse
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Enterprise HRM Solutions
            </p>
          </div>

          {/* Message de bienvenue */}
          <div className="mb-8">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Welcome Back</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Please enter your credentials to access your dashboard.
            </p>
          </div>

          {/* Formulaire */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="font-label-md text-label-md text-on-surface block px-1" htmlFor="email">
                Email Address
              </label>
              <div className="relative">
                <Icon name="mail" size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant bg-surface text-on-surface font-body-md input-focus-ring outline-none transition-all"
                  id="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="password">
                  Password
                </label>
              </div>
              <div className="relative">
                <Icon name="lock" size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  className="w-full pl-10 pr-12 py-3 rounded-lg border border-outline-variant bg-surface text-on-surface font-body-md input-focus-ring outline-none transition-all"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                >
                  <Icon name={showPassword ? "visibility_off" : "visibility"} size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  className="w-4 h-4 text-primary bg-surface border-outline-variant rounded focus:ring-primary/20"
                  id="remember"
                  name="remember"
                  type="checkbox"
                />
                <label className="ml-2 font-body-md text-body-md text-on-surface-variant cursor-pointer" htmlFor="remember">
                  Remember me
                </label>
              </div>
              <a className="font-label-md text-label-md text-primary hover:underline transition-all" href="#">
                Forgot password?
              </a>
            </div>

            <button
              className="w-full bg-primary-container text-on-primary py-3.5 rounded-lg font-headline-sm text-headline-sm hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
              type="submit"
            >
              <span>Login to Dashboard</span>
              <Icon name="arrow_forward" size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* SSO */}
          <div className="mt-8">
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-outline-variant/50" />
              <span className="flex-shrink mx-4 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                Or continue with
              </span>
              <div className="flex-grow border-t border-outline-variant/50" />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <button className="flex items-center justify-center py-2.5 px-4 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors">
                <span className="font-label-md text-label-md text-on-surface">Google</span>
              </button>
              <button className="flex items-center justify-center py-2.5 px-4 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors">
                <span className="font-label-md text-label-md text-on-surface">Microsoft</span>
              </button>
            </div>
          </div>
        </div>

        <footer className="mt-8 flex justify-center flex-wrap gap-x-6 gap-y-2">
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Privacy Policy
          </a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Terms of Service
          </a>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Help Center
          </a>
        </footer>
      </main>
    </div>
  );
}
