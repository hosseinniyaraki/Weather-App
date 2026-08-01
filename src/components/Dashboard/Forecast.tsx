


import React, { useMemo } from "react";
import { Box, Paper, Stack, Typography, useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useApp } from "../../context/AppContext";
import WeatherSkeleton from "../WeatherSkeleton";

import { pickDailyFrom3hForecast } from "../../utils/forecastDaily";
import { getLocalWeatherIcon } from "../../utils/weatherIconMap";


type ForecastItem = {
  dt: number;
  main: {
    temp: number;
    temp_min?: number;
    temp_max?: number;
  };
  weather: {
    icon: string; 
    main: string; 
    description?: string;
  }[];
};

const Forecast: React.FC = () => {

  const { t, i18n } = useTranslation();

  
  const theme = useTheme();

  
  const { forecast, weatherLoading, weatherError } = useApp();

  
  const isDark = theme.palette.mode === "dark";

  
  const darkText = theme.custom.common.darkText;

  
  const containerBg = isDark ? theme.custom.chart.bg : "#E1E9EE";
  const cardBg = isDark ? "rgba(255, 255, 255, 0.05)" : "#CDD9E0";
  const primaryTextColor = isDark ? darkText : "#1f3b57";


  const lang = i18n.resolvedLanguage || i18n.language;
  const isRtl = lang.split("-")[0] === "fa";

  
  const daily = useMemo<ForecastItem[]>(() => {
    const list = forecast?.list;
    if (!list?.length) return [];

    
    const raw = pickDailyFrom3hForecast(list) as unknown;

    
    const pickRepresentative = (items: ForecastItem[]): ForecastItem | null => {
      if (!items.length) return null;

      const noon =
        items.find((it) => {
          const h = new Date(it.dt * 1000).getHours();
          return h >= 11 && h <= 15;
        }) ??
        items[Math.floor(items.length / 2)] ??
        items[0];

      return noon ?? null;
    };

    
    const isForecastItem = (x: unknown): x is ForecastItem => {
      if (!x || typeof x !== "object") return false;
      const o = x as Record<string, unknown>;
      const main = o.main as Record<string, unknown> | undefined;

      return (
        typeof o.dt === "number" &&
        !!main &&
        typeof main.temp === "number" &&
        Array.isArray(o.weather)
      );
    };

    if (!Array.isArray(raw) || raw.length === 0) return [];

    
    if (raw.every(isForecastItem)) return raw;

    if (raw.every((g) => Array.isArray(g))) {
      return (raw as unknown[][])
        .map((g) => (g as unknown[]).filter(isForecastItem))
        .map(pickRepresentative)
        .filter((x): x is ForecastItem => x !== null);
    }

    return [];
  }, [forecast]);

  
  if (weatherLoading) {
    return (
      <Paper
        elevation={0}
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 5,
          bgcolor: containerBg,
          boxShadow: 2,
        }}
      >
        <WeatherSkeleton variant="forecast" />
      </Paper>
    );
  }

  
  if (weatherError) {
    return (
      <Paper
        elevation={0}
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 5,
          bgcolor: containerBg,
          boxShadow: 2,
          mx: 2,
        }}
      >
        <Typography color="error">{weatherError}</Typography>
      </Paper>
    );
  }

  
  if (!forecast || daily.length === 0) return null;

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 3,
        p: 3,
        borderRadius: 5,
        bgcolor: containerBg,
        boxShadow: isDark ? "none" : 2,
        transition: "background-color 0.3s ease",
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontWeight: 700, color: primaryTextColor, mb: 2 }}
      >
        {t("forecast.title", { defaultValue: "Forecast" })}
      </Typography>

      <Stack
        direction="row"
        sx={{
          overflowX: "auto",
          pb: 1,
          gap: 1,

          "&::-webkit-scrollbar": { height: "6px" },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(0,0,0,0.1)",
            borderRadius: "10px",
          },
        }}
      >
        {daily.map((item, idx) => {
          const dt = new Date(item.dt * 1000);

          
          const dayLabel =
            idx === 0
              ? t("days.today", { defaultValue: "Today" })
              : new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
                  weekday: "short",
                }).format(dt);

          const iconCode = item.weather?.[0]?.icon;
          const main = item.weather?.[0]?.main;
          const iconSrc = getLocalWeatherIcon({ icon: iconCode, main });

          return (
            <Paper
              key={item.dt}
              elevation={0}
              sx={{
                minWidth: 110,
                height: 230,
                borderRadius: 6,
                border: isDark
                  ? "1px solid rgba(255,255,255,0.05)"
                  : "1px solid rgba(255,255,255,0.5)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                py: 2,
                bgcolor: cardBg,
                transition: "transform 0.2s ease, background-color 0.3s ease",
                "&:hover": { transform: "translateY(-4px)" },
              }}
            >
              <Box sx={{ textAlign: "center", width: "100%" }}>
                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: isDark ? "grey.400" : "#466785",
                  }}
                >
                  {dayLabel}
                </Typography>

                <Box
                  sx={{
                    width: 38,
                    height: 2,
                    bgcolor: isDark
                      ? "rgba(255,255,255,0.2)"
                      : "rgba(31,59,87,0.35)",
                    borderRadius: 99,
                    mx: "auto",
                    mt: 1,
                  }}
                />
              </Box>

              <Box sx={{ mt: 1 }}>
                <img
                  src={iconSrc}
                  alt={main ?? "weather"}
                  style={{ width: 80, height: 80, objectFit: "contain" }}
                />
              </Box>

              <Typography
                sx={{ fontSize: 16, fontWeight: 800, color: primaryTextColor }}
              >
                {Math.round(item.main.temp)}°C
              </Typography>
            </Paper>
          );
        })}
      </Stack>

      <Typography
        variant="caption"
        sx={{ display: "block", mt: 1, color: "text.secondary", opacity: 0.8 }}
      >
        {t("forecast.note", {
          defaultValue:
            "Note: OpenWeather forecast API returns up to 5 days. Cards are daily summaries.",
        })}
      </Typography>
    </Paper>
  );
};

export default Forecast;
