import { Box, Stack, Typography, useTheme } from "@mui/material";



const Footer = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  
  const footerBg = isDark
    ? "linear-gradient(90deg, #292F45 0%, #3F4861 50.5%, #151D32 98%)"
    : "linear-gradient(90deg, #F3FAFE 0%, rgba(204, 221, 221, 0.619608) 51%, #F3FAFE 100%)";

  const footerText = isDark ? "#F3F4F7" : "rgba(100,116,139,1)";

  
  const iconFilter = isDark ? "brightness(0) invert(1)" : "none";

  return (
    <Box
      component={"footer"}
      sx={{
        color: footerText,
        fontSize: "0.875rem",
        display: "grid",
        gridTemplateColumns: {
          xs: "repeat(1, 1fr)",
          sm: "repeat(2, 1fr)",
          md: "repeat(2, 1fr)",
        },
        alignItems: "center",
        justifyItems: "start",
        mt: 4,
        background: footerBg,
      }}
    >
      <Box
        component={"section"}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          my: 1,
          mx: 1,
          textAlign: "center",
        }}
      >
        <Box
          component="figure"
          sx={{
            m: 0,
            width: { xs: "50px", sm: "50px" },
            height: { xs: "50px", sm: "50px" },
            flexShrink: 0,
          }}
        >
          <img
            src="footer-icon-1.png"
            alt="logo"
            width={50}
            height={50}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: footerText,
            lineHeight: 2,
            fontSize: { xs: "0.7rem", sm: "0.76rem" },
            height: "fit-content",
            width: "100%",
          }}
        >
          {`All rights of this site are reserved for Nadin Sadr Aria Engineering
          Company.`}
        </Typography>
      </Box>

      <Stack
        sx={{
          display: "flex",
          alignItems: "center",
          padding: "12px",
          justifyContent: "end",
          flexDirection: { xs: "column", md: "row" },
          width: "100%",
        }}
      >
        {/* Email */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            marginTop: "1px",
            width: { xs: "100%", md: "125px" },
            textAlign: "center",
          }}
        >
          <Box component="figure" sx={{ m: 0 }}>
            <img
              src="/mail.svg"
              width={25}
              height={25}
              alt="mail"
              style={{ filter: iconFilter }}
            />
          </Box>

          <Typography
            sx={{
              color: footerText,
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
            }}
          >
            info@nadin.ir
          </Typography>
        </Box>

        {/* Calendar */}
        <Box
          sx={{
            width: { xs: "100%", md: "240px" },
            display: "flex",
            alignItems: "center",
            gap: 1,
            mx: { md: 1 },
          }}
        >
          <Box component="figure" sx={{ m: 0, marginTop: 0 }}>
            <img
              src="/calendar_month.svg"
              width={25}
              height={25}
              alt="calendar"
              style={{ filter: iconFilter }}
            />
          </Box>

          <Typography
            sx={{
              color: footerText,
              lineHeight: 1,
              display: "flex",
              alignItems: "center",
            }}
          >
            Monday 23 December 2023
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

export default Footer;

