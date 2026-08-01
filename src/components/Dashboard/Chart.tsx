import { Box, useTheme, useMediaQuery } from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import { useApp } from "../../context/AppContext";
import WeatherChartSkeleton from "./WeatherChartSkeleton";


type MonthCode =
  | "jan"
  | "feb"
  | "mar"
  | "apr"
  | "may"
  | "jun"
  | "jul"
  | "aug"
  | "sep"
  | "oct"
  | "nov"
  | "dec";


const monthCodes: MonthCode[] = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

export default function WeatherChart() {

  const theme = useTheme();

  const { t, i18n } = useTranslation();

 
  const { forecast, weatherLoading, weatherError } = useApp();


  const chartConfig = theme.custom.chart;
  const darkText = theme.custom.common.darkText;
  const isDark = theme.palette.mode === "dark";

  const isMobile = useMediaQuery("(max-width:600px)");
  const isSmallTablet = useMediaQuery("(max-width:700px)");

  const lang = i18n.resolvedLanguage || i18n.language;
  const isRtl = lang.split("-")[0] === "fa";

  
  const tickColor = isDark ? darkText : "#003366";

  const chartData = useMemo(() => {
    if (!forecast || !forecast.list) return [];

    return forecast.list.slice(0, 12).map((item, index) => ({
      month: monthCodes[index],
      temp: Math.round(item.main.temp),
    }));
  }, [forecast]);

  
  const displayData = useMemo(() => {
    return isRtl ? [...chartData].reverse() : chartData;
  }, [chartData, isRtl]);

  
  const monthLabel = (monthCode: MonthCode) =>
    t(`months.${monthCode}`, { defaultValue: monthCode });


  const numberFormatter = (value: number) =>
    isRtl ? new Intl.NumberFormat("fa-IR").format(value) : String(value);

  if (weatherLoading) {
    return (
      <WeatherChartSkeleton
        isRtl={isRtl}
        isDark={isDark}
        tickColor={tickColor}
        chartConfig={chartConfig}
      />
    );
  }

  
  if (weatherError) {
    return <Box sx={{ p: 4, color: "error.main" }}>{weatherError}</Box>;
  }

  return (
    <Box
      sx={{
        height: { xs: 234, md: 245 },
        width: "97%",
        maxWidth: { sm: 590, md: "60%", lg: "100%" },
        // پس‌زمینه هماهنگ با تم روشن/تاریک
        bgcolor: isDark ? chartConfig.bg : "#E1E9EE",
        borderRadius: "24px",
        p: "24px",
        boxShadow: chartConfig.shadow,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        transition: "all 0.3s ease-in-out",
        direction: isRtl ? "rtl" : "ltr",
        mt: 2,
      }}
    >
      <Box
        sx={{
          fontWeight: "bold",
          fontSize: { md: 18 },
          color: isDark ? darkText : "#003366",
          textAlign: isRtl ? "right" : "left",
        }}
      >
        {t("chart.avgMonthlyTemp", {
          defaultValue: "Average Monthly Temperature",
        })}
      </Box>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={displayData}
          margin={{
            top: 10,
            right: isRtl ? 20 : 10,
            left: isRtl ? 10 : -20,
            bottom: 0,
          }}
        >
          <defs>
          
            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor={chartConfig.line}
                stopOpacity={0.3}
              />
              <stop offset="95%" stopColor={chartConfig.line} stopOpacity={0} />
            </linearGradient>
          </defs>

          
          <CartesianGrid
            vertical={false}
            strokeDasharray="5 5"
            stroke={chartConfig.grid}
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            dy={isMobile ? 6 : 10}
            tick={{
              fill: tickColor,
              fontSize: isMobile ? 10 : 12,
              fontWeight: 600,
            }}
            tickFormatter={(value, index) => {
              if (isMobile) return index % 2 === 0 ? monthLabel(value) : "";
              if (isSmallTablet)
                return index === 5 || index === 10 ? "" : monthLabel(value);
              return monthLabel(value);
            }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: tickColor, fontSize: 12, fontWeight: 500 }}
            orientation={isRtl ? "right" : "left"}
            domain={[10, 40]} 
            ticks={[10, 20, 30, 40]}
            tickFormatter={(v) => `${numberFormatter(v)}°c`}
          />

          <Area
            type="monotone"
            dataKey="temp"
            stroke={chartConfig.line}
            strokeWidth={3}
            fill="url(#colorTemp)"
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </Box>
  );
}


