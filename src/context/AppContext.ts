




import { createContext, useContext } from "react";
import type {
  CurrentWeatherResponse,
  ForecastResponse,
} from "../services/weatherApi";


export interface AppContextType {

  mode: "light" | "dark";

  
  lang: "en" | "fa";

  
  user: string;


  city: string;


  weather: CurrentWeatherResponse | null;


  forecast: ForecastResponse | null;

  weatherLoading: boolean;

  
  weatherError: string | null;

  
  setUser: (name: string) => void;

  
  toggleTheme: () => void;


  toggleLang: () => void;

  
  logout: () => void;

  
  login: (name: string) => void;

  
  setLang: (lang: "en" | "fa") => void;

  
  setCity: (city: string) => void;

  
  fetchWeatherByCity: (city: string) => Promise<void>;
}


export const AppContext = createContext<AppContextType | undefined>(undefined);


export const useApp = () => {
  const context = useContext(AppContext);

    if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};
