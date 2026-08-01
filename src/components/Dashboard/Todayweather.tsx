import { Box, Typography, useTheme } from "@mui/material";
import { LocationOn } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useApp } from "../../context/AppContext";
import WeatherWeatherSkeleton from "../WeatherSkeleton";
import { useEffect, useMemo, useState } from "react";
import { getLocalWeatherIcon } from "../../utils/weatherIconMap";

type WeatherCardData = {
  cityCodeOrName: string;
  weekdayCode: string;
  conditionCode: string;
  tempC: number;
  highC: number;
  lowC: number;
  feelsLikeC: number;
  dateText: string;
  localIconSrc: string;
  iconAlt?: string;
  timezone: number;
};

interface ForecastListItem {
  dt: number;
  main: {
    temp: number;
    temp_min?: number;
    temp_max?: number;
    feels_like?: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
}

function mapConditionToCode(main?: string) {
  const m = (main || "").toLowerCase();
  if (m.includes("cloud")) return "cloudy";
  if (m.includes("rain") || m.includes("drizzle")) return "rainy";
  if (m.includes("snow")) return "snowy";
  if (m.includes("thunder")) return "storm";
  if (m.includes("mist") || m.includes("fog") || m.includes("haze"))
    return "fog";
  return "clear";
}

function weekdayCodeFromDate(d: Date) {
  const days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  return days[d.getUTCDay()];
}

function pickClosestForecastItem(list: ForecastListItem[], nowSec: number) {
  if (!list?.length) return null;
  return list.reduce((prev, curr) =>
    Math.abs(curr.dt - nowSec) < Math.abs(prev.dt - nowSec) ? curr : prev,
  );
}

export default function WeatherCard() {
  const theme = useTheme();
  const { t, i18n } = useTranslation();
  const { forecast, weatherLoading, weatherError, city } = useApp();

  const isDark = theme.palette.mode === "dark";
  const isRtl = (i18n.resolvedLanguage || i18n.language).startsWith("fa");

  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const secTimer = setInterval(
      () => setNowSec(Math.floor(Date.now() / 1000)),
      300_000,
    );
    const msTimer = setInterval(() => setNowMs(Date.now()), 1000);

    return () => {
      clearInterval(secTimer);
      clearInterval(msTimer);
    };
  }, []);

  const data = useMemo<WeatherCardData | null>(() => {
    if (!forecast?.list?.length) return null;

    const item = pickClosestForecastItem(
      forecast.list as ForecastListItem[],
      nowSec,
    );
    if (!item) return null;

    const tzOffset = forecast.city.timezone;
    const dtCity = new Date((item.dt + tzOffset) * 1000);

    return {
      cityCodeOrName: forecast.city.name || city || "unknown",
      weekdayCode: weekdayCodeFromDate(dtCity),
      conditionCode: mapConditionToCode(item.weather[0]?.main),
      tempC: Math.round(item.main.temp),
      highC: Math.round(item.main.temp_max ?? item.main.temp),
      lowC: Math.round(item.main.temp_min ?? item.main.temp),
      feelsLikeC: Math.round(item.main.feels_like ?? item.main.temp),
      dateText: new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(dtCity),
      localIconSrc: getLocalWeatherIcon({
        icon: item.weather[0]?.icon,
        main: item.weather[0]?.main,
      }),
      iconAlt: item.weather[0]?.description,
      timezone: tzOffset,
    };
  }, [forecast, city, isRtl, nowSec]);

  const liveTimeText = useMemo(() => {
    if (!data) return "";
    const localOffsetMs = new Date(nowMs).getTimezoneOffset() * 60_000;
    const utcMs = nowMs + localOffsetMs;
    const cityMs = utcMs + data.timezone * 1000;

    return new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZone: "UTC",
    }).format(new Date(cityMs));
  }, [data, isRtl, nowMs]);

  if (weatherLoading) {
    return (
      <Box
        sx={{
          p: "10px",
          mt: 2,
          ml: 2,
          height: "255px",
          borderRadius: "24px",
          bgcolor: theme.custom.weatherCard.bg,
        }}
      >
        <WeatherWeatherSkeleton variant="today" />
      </Box>
    );
  }

  if (weatherError) {
    return <Box sx={{ p: 3, color: "error.main" }}>{weatherError}</Box>;
  }

  if (!data) return null;

  const weekdayLabel = t(`weekdays.${data.weekdayCode}`, {
    defaultValue: data.weekdayCode,
  });
  const conditionLabel = t(`weather.conditions.${data.conditionCode}`, {
    defaultValue: data.conditionCode,
  });

  const getCityKey = (name: string) => {
    if (!name) return "";
    return name.toLowerCase().replace(/\s+/g, "");
  };

  const currentCityName = city || data.cityCodeOrName;
  const cityKey = getCityKey(currentCityName);
  const cityLabel = t(`cities.${cityKey}`, { defaultValue: currentCityName });

  const responsiveTextAlign = {
    xs: "center",
    sm: isRtl ? "start" : "end",
    md: isRtl ? "start" : "end",
  };

  return (
    <Box
      component="main"
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        width: "97%",
        maxWidth: { sm: 590, md: "60%", lg: "100%" },
        p: { xs: "15px", sm: "20px", lg: "15px" },
        mt: { xs: 2, md: 2 },
        borderRadius: "24px",
        bgcolor: theme.custom.weatherCard.bg,
        boxShadow: theme.custom.weatherCard.shadow,
        color: isDark ? theme.custom.common.darkText : "#003366",
        transition: "all 0.3s ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          "&>*": { my: { xs: 1, md: 1, lg: 0 } },
        }}
      >
        <Box
          sx={{
            display: "flex",
            p: "6px 12px",
            bgcolor: theme.custom.weatherCard.pillBg,
            borderRadius: "50px",
            width: "fit-content",
          }}
        >
          <LocationOn sx={{ fontSize: { xs: "1rem", sm: "1.4rem" } }} />
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
              fontSize: { xs: ".7rem", sm: "0.9rem" },
              mt: { xs: "-1px", sm: "-0.3px" },
            }}
          >
            {cityLabel}
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              my: 1,
              fontSize: {
                xs: "1.4rem",
                sm: "1.75rem",
                md: "2rem",
                lg: "2.125rem",
              },
            }}
          >
            {weekdayLabel}
          </Typography>
          <Box sx={{ display: "flex", gap: 1.5, opacity: 0.8 }}>
            <Typography variant="body2">{data.dateText}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {liveTimeText}
            </Typography>
          </Box>
        </Box>

        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 600,
              lineHeight: 1,
              fontSize: {
                xs: "1.4rem",
                sm: "1.75rem",
                md: "2rem",
                lg: "2.125rem",
              },
            }}
          >
            {data.tempC}° C
          </Typography>
          <Typography
            variant="body2"
            sx={{ mt: 1, fontWeight: 500, opacity: 0.9 }}
          >
            {t("weather.high")}: {data.highC} {t("weather.low")}: {data.lowC}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="img"
          src={data.localIconSrc}
          alt={data.iconAlt}
          sx={{
            width: { xs: 100, md: 130 },
            objectFit: "contain",
            filter: isDark
              ? "drop-shadow(0 0 10px rgba(255,255,255,0.12))"
              : "none",
          }}
        />
        <Box sx={{ width: "78%" }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 500,
              mt: 1,
              fontSize: {
                xs: "1.4rem",
                sm: "1.75rem",
                md: "2rem",
                lg: "2.5rem",
              },
              textAlign: responsiveTextAlign,
            }}
          >
            {conditionLabel}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: responsiveTextAlign,
              opacity: 0.8,
              fontSize: { xs: ".9rem", sm: "1rem", lg: "1rem" },
            }}
          >
            {t("weather.feelsLike", { temp: data.feelsLikeC })}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
