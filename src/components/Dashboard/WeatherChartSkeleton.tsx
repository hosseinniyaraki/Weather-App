import { Box, Skeleton, Stack } from "@mui/material";

interface WeatherChartSkeletonProps {
  isRtl: boolean; 
  isDark: boolean; 
  tickColor: string;
  chartConfig: { bg: string; shadow: string }; 
}
function WeatherChartSkeleton({
  isRtl,
  isDark,
  tickColor,
  chartConfig,
}: WeatherChartSkeletonProps) {
  return (
    <Box
      sx={{
        height: { xs: 234, md: 245 }, 
        width: "97%",
        maxWidth: { sm: 590, md: "100%" },
        bgcolor: chartConfig.bg, 
        borderRadius: "24px",
        p: "24px",
        boxShadow: chartConfig.shadow,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        direction: isRtl ? "rtl" : "ltr", 
        "& *": { color: isDark ? tickColor : "#13191f" }, 
      }}
    >
      <Skeleton
        variant="text"
        width="60%"
        height={28}
        sx={{
          transform: "none",
          bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
          borderRadius: 1,
          alignSelf: isRtl ? "flex-end" : "flex-start", // تراز عنوان بر اساس زبان
        }}
      />

      <Box sx={{ position: "relative", flex: 1, minHeight: 0 }}>
        <Skeleton
          variant="rounded"
          width="100%"
          height="100%"
          sx={{
            bgcolor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
            borderRadius: 2,
          }}
        />

        <Stack
          direction="row"
          spacing={1}
          sx={{
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 10,
            justifyContent: "space-between",
            pointerEvents: "none", 
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rounded"
              width={32}
              height={10}
              sx={{
                bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
              }}
            />
          ))}
        </Stack>

        <Stack
          spacing={1}
          sx={{
            position: "absolute",
            top: 12,
            bottom: 32,
            [isRtl ? "right" : "left"]: 8,
            justifyContent: "space-between",
            pointerEvents: "none",
          }}
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rounded"
              width={26}
              height={10}
              sx={{
                bgcolor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
              }}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
}

export default WeatherChartSkeleton;
