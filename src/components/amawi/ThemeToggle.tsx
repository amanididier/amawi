import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Theme = "light" | "dark";
export function ThemeToggle({ theme, onChange }: { theme: Theme; onChange: (theme: Theme) => void }) {
  return <div className="theme-dock" role="group" aria-label="Color theme">
    <Button size="icon" variant="ghost" aria-label="Light mode" aria-pressed={theme === "light"} onClick={() => onChange("light")} className={theme === "light" ? "theme-active" : ""}><Sun /></Button>
    <span className="h-4 w-px bg-border" />
    <Button size="icon" variant="ghost" aria-label="Dark mode" aria-pressed={theme === "dark"} onClick={() => onChange("dark")} className={theme === "dark" ? "theme-active" : ""}><Moon /></Button>
  </div>;
}
