import type { Theme } from "@emotion/react";
import { Box, Stack, type SxProps } from "@mui/material";
import Skeleton from "@mui/material/Skeleton";

type Variant = "today" | "chart" | "forecast";

type Props = {
  variant: Variant;
  isDark?: boolean;
  isRtl?: boolean;
  sx?: SxProps<Theme>;
};

function WeatherSkeleton({
  variant,
  isDark = false,
  isRtl = false,
  sx,
}: Props) {
  const skBg = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  if (variant === "today") {
    return (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          height: { md: "255px", xs: 255 },
          gap: 2,
          ...sx,
        }}
      >
        <Stack spacing={2} sx={{ p: 2, direction: isRtl ? "rtl" : "ltr" }}>
          <Skeleton
            variant="rounded"
            width={180}
            height={36}
            sx={{ borderRadius: "50px", bgcolor: skBg }}
          />
          <Skeleton
            variant="text"
            width="50%"
            height={40}
            sx={{ transform: "none", bgcolor: skBg }}
          />
          <Stack direction="row" spacing={2}>
            <Skeleton
              variant="text"
              width={90}
              height={20}
              sx={{ transform: "none", bgcolor: skBg }}
            />
            <Skeleton
              variant="text"
              width={70}
              height={20}
              sx={{ transform: "none", bgcolor: skBg }}
            />
          </Stack>
          <Skeleton
            variant="text"
            width="45%"
            height={55}
            sx={{ transform: "none", bgcolor: skBg }}
          />
          <Skeleton
            variant="text"
            width="70%"
            height={22}
            sx={{ transform: "none", bgcolor: skBg }}
          />
        </Stack>

        <Stack spacing={2} sx={{ p: 2, alignItems: "flex-end" }}>
          <Skeleton
            variant="circular"
            width={90}
            height={90}
            sx={{ bgcolor: skBg }}
          />
          <Skeleton
            variant="text"
            width="60%"
            height={40}
            sx={{ transform: "none", bgcolor: skBg }}
          />
          <Skeleton
            variant="text"
            width="75%"
            height={24}
            sx={{ transform: "none", bgcolor: skBg }}
          />
        </Stack>
      </Box>
    );
  }

  if (variant === "chart") {
    return (
      <Box
        sx={{
          height: { xs: 234, md: 245 },
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 2,
          ...sx,
        }}
      >
        <Skeleton
          variant="text"
          width="60%"
          height={28}
          sx={{ transform: "none", bgcolor: skBg }}
        />
        <Box sx={{ position: "relative", flex: 1, minHeight: 0 }}>
          <Skeleton
            variant="rounded"
            width="100%"
            height="100%"
            sx={{ borderRadius: 12, bgcolor: skBg }}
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
            }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                key={i}
                variant="rounded"
                width={32}
                height={10}
                sx={{ bgcolor: skBg }}
              />
            ))}
          </Stack>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, ...sx }}>
      <Skeleton
        variant="text"
        width="40%"
        height={26}
        sx={{ transform: "none", bgcolor: skBg }}
      />
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton
          key={i}
          variant="rounded"
          height={44}
          sx={{ borderRadius: 12, bgcolor: skBg }}
        />
      ))}
    </Box>
  );
}

export default WeatherSkeleton;
