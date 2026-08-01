import { useEffect, useMemo, useState } from "react";
import { AppContext } from "./AppContext";
import { CssBaseline, ThemeProvider } from "@mui/material";
import i18n from "../i18n";

import {
  getCurrentWeather,
  getForecast,
  type CurrentWeatherResponse,
  type ForecastResponse,
} from "../services/weatherApi";
import { getAppTheme } from "../theme";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<"light" | "dark">(
    () => (localStorage.getItem("theme") as "light" | "dark") || "light",
  );

  const [lang, setLang] = useState<"en" | "fa">(
    () => (localStorage.getItem("lang") as "en" | "fa") || "en",
  );

  const [user, setUser] = useState(() => localStorage.getItem("user") || "");

  const [city, setCityState] = useState<string>(
    () => localStorage.getItem("city") || "tehran",
  );

  const [weather, setWeather] = useState<CurrentWeatherResponse | null>(null);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);

  const [weatherLoading, setWeatherLoading] = useState(false);

  const [weatherError, setWeatherError] = useState<string | null>(null);

  const theme = useMemo(() => getAppTheme(mode, lang), [mode, lang]);

  useEffect(() => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);

    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const fetchAllData = async () => {
      setWeatherLoading(true);
      setWeatherError(null);
      try {
        const [current, forecastData] = await Promise.all([
          getCurrentWeather(city),
          getForecast(city),
        ]);

        setWeather(current);
        setForecast(forecastData);
      } catch (error) {
        const msg =
          error instanceof Error ? error.message : "Error loading data";
        setWeatherError(msg);
        setWeather(null);
        setForecast(null);
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchAllData();
  }, [city]);

  const setCity = (nextCity: string) => {
    if (!nextCity) return;

    const normalizedCity = nextCity.toLowerCase().trim();

    setCityState(normalizedCity);
    localStorage.setItem("city", normalizedCity);
  };

  const toggleTheme = () => {
    setMode((prev) => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", next);
      return next;
    });
  };

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "fa" : "en"));
  };

  const login = (name: string) => {
    setUser(name);
    localStorage.setItem("user", name);
  };

  const logout = () => {
    setUser("");
    localStorage.removeItem("user");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AppContext.Provider
        value={{
          mode,
          lang,
          user,
          city,
          weather,
          forecast,
          weatherLoading,
          weatherError,
          setUser,
          toggleTheme,
          toggleLang,
          logout,
          login,
          setLang,
          setCity,
          fetchWeatherByCity: async (c) => setCity(c), // هدایت به تابع اصلی برای یکپارچگی
        }}
      >
        {children}
      </AppContext.Provider>
    </ThemeProvider>
  );
}
