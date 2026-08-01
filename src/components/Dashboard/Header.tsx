import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Typography,
  Select,
  IconButton,
  Button,
  Popover,
  Divider,
  useTheme,
  CircularProgress,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import SettingsIcon from "@mui/icons-material/Settings";
import React, { useState } from "react";
import { DarkMode, LightMode, Logout } from "@mui/icons-material";
import { useApp } from "../../context/AppContext";
import type { SelectChangeEvent } from "@mui/material/Select";


const Header = () => {
  const {
    // user,
    mode,
    toggleTheme,
    logout,
    setLang,
    city,
    setCity,
    weatherLoading,
  } = useApp();

  const { t, i18n } = useTranslation();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const theme = useTheme();
  const h = theme.custom.header;

  const handleCloseMenu = () => setAnchorEl(null);

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleChangeLanguage = (next: "en" | "fa") => {
    setLang(next);
  };

  const handleChangeMode = () => {
    toggleTheme();
  };
  const handleChangeCity = (event: SelectChangeEvent<string>) => {
    setCity(event.target.value);
  };

  return (
    <Box
      component={"header"}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: "center",
        px: 3,
        py: 2,
        backgroundColor: h.bg,
        boxShadow: h.shadow,
        transition: "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <Box
        component={"section"}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "center", md: "start" },
          width: { xs: "90%", md: "42%" },
          marginBottom: { xs: "15px", sm: "10px", md: "0px", lg: "0px" },
          "&>*": { mx: 1 },
        }}
      >
        <img
          src="/logo.png"
          alt="Logo"
          width={50}
          height={50}
          style={{ borderRadius: 9999 }}
        />

        <Typography
          variant="h6"
          sx={{
            fontSize: { xs: 14 },
            my: 1,
            display: "flex",
            alignItems: "center",
            fontWeight: "regular",
            color: h.text,
            "& span": { fontWeight: 700 },
          }}
        >
          {t("header.title")} , {t("header.welcome")}
        </Typography>
      </Box>

      <Box
        component={"form"}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: { xs: "90%", md: "40%" },
        }}
      >
        <FormControl
          size="small"
          sx={{
            width: "271px",
            marginInlineEnd: "8px",

            "& .MuiOutlinedInput-root": {
              height: "40px",
              borderRadius: "6px",
              backgroundColor: h.selectBg,

              "& fieldset": { borderColor: h.selectBorder },
              "&:hover fieldset": { borderColor: h.selectHoverBorder },
              "&.Mui-focused fieldset": { borderColor: h.selectFocusBorder },
            },

            "& .MuiInputLabel-root": {
              fontSize: "14px",
              color: h.selectLabel,
              fontWeight: 400,
            },

            "& .MuiSelect-select": {
              color: h.text,
            },

            "& .MuiSvgIcon-root": {
              color: h.subText,
            },

            "& .MuiInputLabel-shrink": {
              paddingLeft: "4px",
              paddingRight: "4px",
            },

            "& legend": { width: "112px" },
          }}
        >
          <InputLabel>{t("header.searchLocation")}</InputLabel>

          <Select
            value={city.toLowerCase()}
            label={t("header.searchLocation")}
            onChange={handleChangeCity}
            disabled={weatherLoading}
          >
            <MenuItem value="san francisco">
              {t("cities.sanfrancisco")}
            </MenuItem>

            <MenuItem value="tehran">{t("cities.tehran")}</MenuItem>
            <MenuItem value="london">{t("cities.london")}</MenuItem>
          </Select>
        </FormControl>

        {weatherLoading && (
          <CircularProgress
            size={22}
            sx={{
              marginInlineEnd: "8px",
              color: h.subText,
            }}
          />
        )}

        <Box
          sx={{
            border: "1px solid",
            borderRadius: "10px",
            transition: "all 0.2s",
            borderColor: open ? h.settingsOpen.border : h.settingsIdle.border,
            bgcolor: open ? h.settingsOpen.bg : h.settingsIdle.bg,
          }}
        >
          <IconButton
            aria-describedby={id}
            onClick={handleOpenMenu}
            sx={{
              borderRadius: "10px",
              padding: "10px",
              "&:hover": { backgroundColor: "transparent" },
            }}
          >
            <SettingsIcon
              sx={{
                color: open ? h.settingsOpen.icon : h.settingsIdle.icon,
                fontSize: 22,
              }}
            />
          </IconButton>
        </Box>
      </Box>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: i18n.language === "fa" ? "right" : "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: i18n.language === "fa" ? "right" : "left",
        }}
        sx={{
          "& .MuiPaper-root": {
            marginTop: "8px",
            borderRadius: "12px",
            boxShadow: h.popover.shadow,
            padding: "16px",
            width: "220px",
            backgroundColor: h.popover.bg,
            border: `1px solid ${h.popover.border}`,
          },
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 700, color: h.popover.title, mb: 1 }}
        >
          {t("settings.mode")}
        </Typography>

        <Box sx={{ display: "flex", mb: 2, cursor: "pointer" }}>
          <Box
            onClick={handleChangeMode}
            sx={{
              flex: 1,
              padding: "8px 12px",
              borderRadius:
                i18n.language === "fa" ? "0 6px 6px 0" : "6px 0 0 6px",

              border:
                mode === "light"
                  ? `1px solid ${h.pill.activeBorder}`
                  : `1px solid ${h.pill.idleBorder}`,
              backgroundColor:
                mode === "light" ? h.pill.activeBg : h.pill.idleBg,
              color: mode === "light" ? h.pill.activeText : h.pill.idleText,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "14px",
              transition: "all 0.3s ease",
            }}
          >
            <LightMode sx={{ fontSize: 18, marginInlineEnd: 1 }} />
            {t("settings.light")}
          </Box>

          <Box
            onClick={handleChangeMode}
            sx={{
              flex: 1,
              padding: "8px 12px",
              borderRadius:
                i18n.language === "fa" ? "6px 0 0 6px" : "0 6px 6px 0",

              border:
                mode === "dark"
                  ? `1px solid ${h.pill.activeBorder}`
                  : `1px solid ${h.pill.idleBorder}`,
              backgroundColor:
                mode === "dark" ? h.pill.activeBg : h.pill.idleBg,
              color: mode === "dark" ? h.pill.activeText : h.pill.idleText,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "14px",
              transition: "all 0.3s ease",
            }}
          >
            <DarkMode sx={{ fontSize: 18, marginInlineEnd: 1 }} />
            {t("settings.dark")}
          </Box>
        </Box>

        <Divider
          sx={{
            mb: 2,
            borderColor:
              theme.palette.mode === "dark"
                ? "rgba(148,163,184,0.25)"
                : "rgba(0,0,0,0.08)",
          }}
        />

        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 700, color: h.popover.title, mb: 1 }}
        >
          {t("settings.language")}
        </Typography>

        <Box sx={{ display: "flex", mb: 2, cursor: "pointer" }}>
          <Box
            onClick={() => handleChangeLanguage("en")}
            sx={{
              flex: 1,
              padding: "8px 12px",
              borderRadius:
                i18n.language === "fa" ? "0 6px 6px 0" : "6px 0 0 6px",

              border:
                i18n.language === "en"
                  ? `1px solid ${h.pill.activeBorder}`
                  : `1px solid ${h.pill.idleBorder}`,
              backgroundColor:
                i18n.language === "en" ? h.pill.activeBg : h.pill.idleBg,
              color:
                i18n.language === "en" ? h.pill.activeText : h.pill.idleText,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "14px",
              transition: "all 0.3s ease",
            }}
          >
            {t("settings.lang.en")}
          </Box>

          <Box
            onClick={() => handleChangeLanguage("fa")}
            sx={{
              flex: 1,
              padding: "8px 12px",
              borderRadius:
                i18n.language === "fa" ? "6px 0 0 6px" : "0 6px 6px 0",

              border:
                i18n.language === "fa"
                  ? `1px solid ${h.pill.activeBorder}`
                  : `1px solid ${h.pill.idleBorder}`,
              backgroundColor:
                i18n.language === "fa" ? h.pill.activeBg : h.pill.idleBg,
              color:
                i18n.language === "fa" ? h.pill.activeText : h.pill.idleText,

              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "14px",
              transition: "all 0.3s ease",
            }}
          >
            {t("settings.lang.fa")}
          </Box>
        </Box>

        <Divider
          sx={{
            mb: 2,
            borderColor:
              theme.palette.mode === "dark"
                ? "rgba(148,163,184,0.25)"
                : "rgba(0,0,0,0.08)",
          }}
        />

        <Button
          variant="text"
          startIcon={<Logout sx={{ fontSize: 20 }} />}
          onClick={() => {
            logout();
            handleCloseMenu();
          }}
          sx={{
            width: "100%",
            justifyContent: "flex-start",
            color: h.exitText,
            textTransform: "none",
            flexDirection: i18n.language === "fa" ? "row-reverse" : "row",
            fontWeight: 700,
            fontSize: "16px",
            padding: "10px 16px",
            borderRadius: "8px",
            "&:hover": {
              backgroundColor: h.exitHoverBg,
            },
          }}
        >
          {t("settings.exit")}
        </Button>
      </Popover>
    </Box>
  );
};

export default Header;
