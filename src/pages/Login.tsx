import { useNavigate } from "react-router-dom";
import * as React from "react";
import type { SelectChangeEvent } from "@mui/material/Select";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme,
} from "@mui/material";
import { useApp } from "../context/AppContext";
import { useTranslation } from "react-i18next";

export default function Login() {
  const { login, lang, setLang } = useApp();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const isRtl = lang === "fa";

  const loginTheme = theme.custom.login;

  const [name, setName] = React.useState("");
  const [error, setError] = React.useState("");

  const handleLogin = (): void => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError(t("validation.nameRequired"));
      return;
    }

    if (trimmed.length < 4) {
      setError(t("validation.nameMinLength"));
      return;
    }

    setError("");
    login(trimmed);
    navigate("/dashboard");
  };

  const onSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleLogin();
  };

  const onChangeLanguage = (e: SelectChangeEvent) => {
    setLang(e.target.value as "en" | "fa");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        bgcolor: loginTheme.pageBg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, sm: 4 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "980px",
          borderRadius: 3,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          minHeight: { xs: "auto", md: 520 },
          bgcolor: loginTheme.cardBg,
          border: "1px solid",
          borderColor: loginTheme.cardBorder,
        }}
      >
        {/* Form */}
        <Box
          sx={{
            p: { xs: 3, sm: 5, md: 6 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            direction: isRtl ? "rtl" : "ltr",
          }}
        >
          <Typography
            variant="h5"
            sx={{
              mb: 4,
              textAlign: "center",
              fontWeight: "bold",
              width: "100%",
              color: loginTheme.primaryText,
            }}
          >
            {t("login")}
          </Typography>

          <Box
            component="form"
            onSubmit={onSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width: "100%",
              maxWidth: "386px",
            }}
          >
            <TextField
              fullWidth
              label={t("settings.language")}
              placeholder={t("validation.namePlaceholder")}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError("");
              }}
              error={Boolean(error)}
              helperText={error ? error : " "}
              sx={{
                "& .MuiInputLabel-root": {
                  color: loginTheme.secondaryText,
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: loginTheme.primaryText,
                },
                "& .MuiOutlinedInput-input": {
                  px: "12px",
                  color: loginTheme.primaryText,
                },
                "& .MuiOutlinedInput-root": {
                  height: 56,
                  borderRadius: "4px",
                  bgcolor: loginTheme.fieldBg,
                  "& fieldset": { border: `1px solid ${loginTheme.fieldBorder}` },
                  "&:hover fieldset": { border: `1px solid ${loginTheme.fieldBorder}` },
                  "&.Mui-focused fieldset": {
                    border: `1px solid ${loginTheme.fieldBorder}`,
                  },
                },
                "& .MuiFormHelperText-root": {
                  color: loginTheme.secondaryText,
                  textAlign: isRtl ? "right" : "left",
                },
              }}
            />
            {error && <Alert severity="error">{error}</Alert>}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: { xs: 4, md: 20 },
                py: 1.5,
                borderRadius: "4px",
                textTransform: "none",
                fontWeight: 400,
                bgcolor: "primary.main",
                boxShadow: "none",
                "&:hover": { bgcolor: "#1E88E5", boxShadow: "none" },
              }}
            >
              {t("login")}
            </Button>
          </Box>
        </Box>

        {/* Illustration */}
        <Box sx={{ display: { xs: "none", md: "flex" }, p: 0 }}>
          <Box
            component="img"
            src={isDark ? "/dark-mode-login.svg" : "/login-bg.svg"}
            alt="login background"
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </Box>
      </Paper>

      {/* Language selector */}
      <Box
        sx={{
          mt: 3,
          display: "flex",
          justifyContent: "center",
          width: "100%",
          maxWidth: 220,
        }}
      >
        <FormControl variant="standard" fullWidth size="small">
          <InputLabel
            id="language-label"
            sx={{ color: loginTheme.secondaryText }}
          >
            {t("language")}
          </InputLabel>

          <Select
            labelId="language-label"
            value={lang}
            onChange={onChangeLanguage}
            sx={{
              color: loginTheme.primaryText,
              "& .MuiSvgIcon-root": { color: loginTheme.primaryText },
              "&:before": {
                borderBottomColor: loginTheme.fieldBorder,
              },
              "&:after": { borderBottomColor: loginTheme.primaryText },
            }}
          >
            <MenuItem value="en">{t("settings.lang.en")}</MenuItem>
            <MenuItem value="fa">{t("settings.lang.fa")}</MenuItem>
          </Select>

          <Typography
            variant="caption"
            sx={{
              mt: 1,
              display: "block",
              textAlign: "center",
              color: loginTheme.secondaryText,
            }}
          >
            {t(`settings.lang.${lang}`)}
          </Typography>
        </FormControl>
      </Box>
    </Box>
  );
}