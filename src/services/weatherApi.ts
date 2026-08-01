


import axios, { type AxiosInstance } from "axios";




const API_KEY = "b8edeb4afa81098b71ae8e50177dec11";




const api: AxiosInstance = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
  params: {
    appid: API_KEY,
    units: "metric", // دریافت دما به صورت سانتی‌گراد (به جای فارنهایت یا کلوین)
  },
});

export type CurrentWeatherResponse = {
  name: string;      
  dt: number;        
  timezone: number;    
  main: {
    temp: number;      
    feels_like: number;
    temp_min: number;  
    temp_max: number;  
  };
  weather: Array<{
    main: string;        
    description: string; 
    icon: string;        
  }>;
};


export type ForecastResponse = {
  city: {
    name: string;
    timezone: number;
  };
  list: Array<{
    dt: number;
    main: {
      temp: number;
      temp_min: number;
      temp_max: number;
    };
    weather: Array<{
      main: string;
      description: string;
      icon: string;
    }>;
  }>;
};


type ApiErrorResponse = {
  message?: string;
};


  function toErrorMessage(err: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(err)) {
    const status = err.response?.status;

    if (status === 404) return "City not found";

    const apiMsg = err.response?.data?.message;
    if (typeof apiMsg === "string") return apiMsg;

    return fallback;
  }

  return fallback;
}


export async function getCurrentWeather(
  city: string
): Promise<CurrentWeatherResponse> {
  try {
    const { data } = await api.get<CurrentWeatherResponse>("/weather", {
      params: { q: city }, // نام شهر به عنوان پارامتر ارسال می‌شود
    });

    return data;
  } catch (err) {
    throw new Error(toErrorMessage(err, "Failed to fetch current weather"), {
      cause: err,
    });
  }
}


export async function getForecast(city: string): Promise<ForecastResponse> {
  try {
    const { data } = await api.get<ForecastResponse>("/forecast", {
      params: { q: city },
    });
    
    return data;
  } catch (err) {
    throw new Error(toErrorMessage(err, "Failed to fetch forecast"), {
      cause: err,
    });
  }
}
