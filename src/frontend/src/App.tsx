import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { NavBar } from "./components/NavBar";
import { SplashScreen } from "./components/SplashScreen";
import { Dashboard } from "./pages/Dashboard";
import { GoalsPage } from "./pages/GoalsPage";
import { MonthlyPage } from "./pages/MonthlyPage";
import { YearlyPage } from "./pages/YearlyPage";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <>
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <AnimatePresence>
        {!showSplash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex flex-col"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.08 0.022 252), oklch(0.12 0.025 248))",
            }}
          >
            <main className="flex-1 pb-20">
              <AnimatePresence mode="wait">
                {activeTab === "dashboard" && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Dashboard />
                  </motion.div>
                )}
                {activeTab === "monthly" && (
                  <motion.div
                    key="monthly"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MonthlyPage />
                  </motion.div>
                )}
                {activeTab === "yearly" && (
                  <motion.div
                    key="yearly"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <YearlyPage />
                  </motion.div>
                )}
                {activeTab === "goals" && (
                  <motion.div
                    key="goals"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <GoalsPage />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            <footer
              className="border-t py-8 mb-16"
              style={{
                borderColor: "oklch(0.88 0.15 205 / 10%)",
                background: "oklch(0.10 0.022 252)",
              }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/generated/puma-logo-transparent.dim_400x400.png"
                    alt="Puma"
                    className="w-8 h-8 object-contain"
                    style={{ filter: "brightness(0) invert(1) opacity(0.6)" }}
                  />
                  <span
                    className="font-display font-black uppercase tracking-widest text-sm"
                    style={{ color: "oklch(0.88 0.15 205 / 60%)" }}
                  >
                    PUMA GO
                  </span>
                </div>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.68 0.025 230 / 60%)" }}
                >
                  © {new Date().getFullYear()}. Built with ❤ using{" "}
                  <a
                    href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:opacity-100 transition-opacity"
                    style={{ color: "oklch(0.88 0.15 205 / 60%)" }}
                  >
                    caffeine.ai
                  </a>
                </p>
              </div>
            </footer>

            <NavBar activeTab={activeTab} onTabChange={setActiveTab} />
          </motion.div>
        )}
      </AnimatePresence>

      <Toaster />
    </>
  );
}
