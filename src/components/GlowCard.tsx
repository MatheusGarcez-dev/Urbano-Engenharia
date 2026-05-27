import React from "react";
import BorderGlow from "./BorderGlow";

type Theme = "dark" | "light";

const presets: Record<
  Theme,
  {
    backgroundColor: string;
    glowColor: string;
    colors: string[];
    fillOpacity: number;
  }
> = {
  dark: {
    backgroundColor: "rgba(17, 13, 20, 0.94)",
    glowColor: "48 92 58",
    colors: ["#F2DA2A", "#EAE05A", "#F2DA2A"],
    fillOpacity: 0.45,
  },
  light: {
    backgroundColor: "rgba(255, 255, 255, 0.98)",
    glowColor: "48 75 45",
    colors: ["#F2DA2A", "#D9C220", "#F2DA2A"],
    fillOpacity: 0.35,
  },
};

export default function GlowCard({
  children,
  theme = "dark",
  className = "",
  borderRadius = 26,
  animated = false,
}: {
  children: React.ReactNode;
  theme?: Theme;
  className?: string;
  borderRadius?: number;
  animated?: boolean;
}) {
  const p = presets[theme];
  const borderFix =
    theme === "light" ? "!border-black/[0.08]" : "!border-white/12";

  return (
    <BorderGlow
      backgroundColor={p.backgroundColor}
      borderRadius={borderRadius}
      glowColor={p.glowColor}
      colors={p.colors}
      fillOpacity={p.fillOpacity}
      animated={animated}
      className={[borderFix, className].filter(Boolean).join(" ")}
    >
      {children}
    </BorderGlow>
  );
}
