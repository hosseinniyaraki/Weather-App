import { createTheme } from "@mui/material";

// TypeScript Declaration Merging for Custom Theme Properties
declare module "@mui/material/styles" {
  interface Theme {
    custom: {
      common: {
        darkText: string;
      };
      login: {
        pageBg: string;
        cardBg: string;
        cardBorder: string;
        primaryText: string;
        secondaryText: string;
        fieldBorder: string;
        fieldBg: string;
      };
      weatherCard: {
        bg: string;
        pillBg: string;
        text: string;
        subText: string;
        shadow: string;
      };
      chart: {
        bg: string;
        title: string;
        grid: string;
        ticks: string;
        line: string;
        shadow: string;
      };
      header: {
        bg: string;
        shadow: string;
        text: string;
        subText: string;
        selectBorder: string;
        selectHoverBorder: string;
        selectFocusBorder: string;
        selectLabel: string;
        selectBg: string;
        settingsIdle: {
          border: string;
          bg: string;
          icon: string;
        };
        settingsOpen: {
          border: string;
          bg: string;
          icon: string;
        };
        popover: {
          bg: string;
          border: string;
          shadow: string;
          title: string;
        };
        pill: {
          idleBg: string;
          idleBorder: string;
          idleText: string;
          activeBg: string;
          activeBorder: string;
          activeText: string;
        };
        exitText: string;
        exitHoverBg: string;
      };
      forecastCard: {
        bg: string;
        idleBg: string;
        activeBg: string;
        activeBorder: string;
        activeShadow: string;
        title: string;
        subText: string;
        separatorGradient: string;
      };
    };
  }

  interface ThemeOptions {
    custom?: Theme["custom"];
  }
}

export const getAppTheme = (mode: "light" | "dark", lang: "en" | "fa") =>
  createTheme({
    typography: {
      fontFamily:
        lang === "fa"
          ? '"IRANYekanX", "Roboto", "Arial", sans-serif'
          : '"Roboto", "Helvetica", "Arial", sans-serif',
    },

    palette: {
      mode,
      primary: { main: "#2196F3" },
      background: {
        default: mode === "light" ? "#F4F7FA" : "#0B1220",
        paper: mode === "light" ? "#FFFFFF" : "#0F172A",
      },
      text: {
        primary: mode === "light" ? "#003464" : "#EAF2FF",
      },
    },

    direction: lang === "fa" ? "rtl" : "ltr",

    custom: {
      common: {
        darkText: "#F3F4F7",
      },

      // اضافه شدن تنظیمات تم صفحه لاگین
      login: {
        pageBg: mode === "dark" ? "#0F172A" : "#f4f6fb",
        cardBg: mode === "dark" ? "#2B3447" : "#FFFFFF",
        cardBorder: mode === "dark" ? "rgba(255,255,255,0.14)" : "rgba(0, 0, 0, 0.12)",
        primaryText: mode === "dark" ? "#F3F4F7" : "#003464",
        secondaryText: mode === "dark" ? "rgba(243,244,247,0.75)" : "rgba(0,0,0,0.6)",
        fieldBorder: mode === "dark" ? "rgba(243,244,247,0.35)" : "#0000003B",
        fieldBg: mode === "dark" ? "rgba(15,23,42,0.25)" : "transparent",
      },

      weatherCard: {
        bg: mode === "light" ? "#E9F0F5" : "#2B344A",
        pillBg: mode === "light" ? "#DCE7EF" : "#3A455E",
        text: mode === "light" ? "#0B3A67" : "#EAF2FF",
        subText: mode === "light" ? "#355E86" : "#BFD2EA",
        shadow:
          mode === "light"
            ? "0px 10px 25px rgba(15, 23, 42, 0.12)"
            : "0px 10px 25px rgba(0, 0, 0, 0.35)",
      },

      chart: {
        bg: mode === "light" ? "#E9F0F5" : "#2B344A",
        title: mode === "light" ? "#0B3A67" : "#EAF2FF",
        grid: mode === "light" ? "#cbd5e1" : "#475569",
        ticks: mode === "light" ? "#475569" : "#94a3b8",
        line: mode === "light" ? "#6366f1" : "#818cf8",
        shadow:
          mode === "light"
            ? "0px 10px 25px rgba(15, 23, 42, 0.12)"
            : "0px 10px 25px rgba(0, 0, 0, 0.35)",
      },

      header: {
        bg: mode === "light" ? "#F3FAFE" : "#0F172A",
        shadow:
          mode === "light"
            ? "0px 4px 10px 0px #00000026"
            : "0px 4px 10px 0px #A6A5A526",
        text: mode === "light" ? "#003464" : "#EAF2FF",
        subText: mode === "light" ? "#7B8794" : "#94A3B8",
        selectBorder: mode === "light" ? "#BFC8D0" : "#334155",
        selectHoverBorder: mode === "light" ? "#90A4AE" : "#475569",
        selectFocusBorder: "#2196F3",
        selectLabel: mode === "light" ? "#7B8794" : "#94A3B8",
        selectBg: mode === "light" ? "#FFFFFF" : "#0B1220",
        settingsIdle: {
          border: mode === "light" ? "#BBC1C4" : "#334155",
          bg: mode === "light" ? "#FFFFFF" : "#0B1220",
          icon: mode === "light" ? "#7B8794" : "#94A3B8",
        },
        settingsOpen: {
          border: "#009CD8",
          bg: mode === "light" ? "#CFEDFA" : "rgba(0,156,216,0.18)",
          icon: "#009CD8",
        },
        popover: {
          bg: mode === "light" ? "#FFFFFF" : "#0B1220",
          border:
            mode === "light"
              ? "rgba(0,0,0,0.08)"
              : "rgba(148,163,184,0.22)",
          shadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.10)",
          title: mode === "light" ? "#7B8794" : "#94A3B8",
        },
        pill: {
          idleBg: mode === "light" ? "#FFFFFF" : "#0B1220",
          idleBorder: mode === "light" ? "#BFC8D0" : "#334155",
          idleText: mode === "light" ? "#7B8794" : "#94A3B8",
          activeBg: mode === "light" ? "#CFEDFA" : "rgba(0,156,216,0.18)",
          activeBorder: "#009CD8",
          activeText: "#009CD8",
        },
        exitText: mode === "light" ? "#000000DE" : "#EAF2FF",
        exitHoverBg:
          mode === "light"
            ? "rgba(211, 47, 47, 0.08)"
            : "rgba(211, 47, 47, 0.14)",
      },

      forecastCard: {
        bg: mode === "light" ? "#E9F0F5" : "#292F45",
        idleBg: mode === "light" ? "#DDE5E9" : "#3F4861",
        activeBg: mode === "light" ? "#FFFFFF" : "#2B344A",
        activeBorder: "#5AA9FF",
        activeShadow: "0px 10px 20px rgba(0,0,0,0.05)",
        title: mode === "light" ? "#003366" : "#EAF2FF",
        subText: mode === "light" ? "#355E86" : "#BFD2EA",
        separatorGradient:
          mode === "light"
            ? "rgba(0,0,0,0.15)"
            : "rgba(255,255,255,0.15)",
      },
    },
  });