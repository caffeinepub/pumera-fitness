import { motion } from "motion/react";

interface NavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navLinks = [
  { id: "dashboard", label: "DASHBOARD" },
  { id: "monthly", label: "MONTHLY" },
  { id: "yearly", label: "YEARLY" },
  { id: "goals", label: "GOALS" },
];

export function NavBar({ activeTab, onTabChange }: NavBarProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t"
      style={{
        background: "oklch(0.10 0.022 252 / 90%)",
        backdropFilter: "blur(12px)",
        borderColor: "oklch(0.88 0.15 205 / 15%)",
      }}
    >
      <div className="flex items-center justify-center h-16 gap-1 px-2">
        {navLinks.map((link) => (
          <button
            type="button"
            key={link.id}
            onClick={() => onTabChange(link.id)}
            data-ocid={`nav.${link.id}.link`}
            className="relative flex items-center justify-center px-5 py-2 font-display font-semibold text-xs uppercase tracking-widest transition-colors duration-200 rounded-lg min-w-[72px]"
            style={{
              color:
                activeTab === link.id
                  ? "oklch(0.55 0.22 10)"
                  : "oklch(0.58 0.025 230)",
              textShadow:
                activeTab === link.id
                  ? "0 0 16px oklch(0.88 0.15 205 / 80%)"
                  : "none",
            }}
          >
            {activeTab === link.id && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute inset-0 rounded-lg"
                style={{
                  background: "oklch(0.88 0.15 205 / 10%)",
                  border: "1px solid oklch(0.88 0.15 205 / 30%)",
                  boxShadow: "0 0 12px oklch(0.88 0.15 205 / 20%)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative z-10">{link.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
