import i18n from "i18next";

import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        validation: {
          language: "Language",

          nameRequired: "Name is required",
          nameMinLength: "Name must be at least 4 characters",
          namePlaceholder: "e.g. John Doe",
        },

        login: "Login",
        logout: "Logout",
        name: "Name",
        welcome: "Welcome",

        header: {
          title: "Weather Dashboard",
          welcome: "Welcome",
          searchLocation: "Search Your Location",
          mode: "Mode",
          language: "Language",
          exit: "Exit",
          light: "Light",
          dark: "Dark",
        },

        weather: {
          high: "High",
          low: "Low",

          feelsLike: "Feels like {{temp}}°",

          conditions: {
            cloudy: "Cloudy",
            rainy: "Rainy",
            snowy: "Snowy",
            storm: "Stormy",
            fog: "Foggy",
            clear: "Clear",
          },
        },

        cities: {
          sanfrancisco: "San Francisco",
          tehran: "Tehran",
          london: "London",
        },

        settings: {
          mode: "Mode",
          light: "Light",
          dark: "Dark",
          language: "Language",
          exit: "Exit",

          lang: {
            en: "EN",
            fa: "FA",
          },
        },

        chart: {
          avgMonthlyTemp: "Average Monthly Temperature",
        },

        months: {
          jan: "Jan",
          feb: "Feb",
          mar: "Mar",
          apr: "Apr",
          may: "May",
          jun: "Jun",
          jul: "Jul",
          aug: "Aug",
          sep: "Sep",
          oct: "Oct",
          nov: "Nov",
          dec: "Dec",
        },

        forecast: {
          title: "5 days Forecast",
        },

        weekdays: {
          today: "Today",
          mon: "Mon",
          tue: "Tue",
          wed: "Wed",
          thu: "Thu",
          fri: "Fri",
          sat: "Sat",
          sun: "Sun",
        },

        days: {
          today: "Today",
        },
      },
    },

    fa: {
      translation: {
        validation: {
          language: "زبان",
          nameRequired: "نام الزامی است",
          nameMinLength: "نام باید حداقل ۴ کاراکتر باشد",
          namePlaceholder: "مثلاً علی رضایی",
        },

        header: {
          title: "داشبورد آب و هوا",
          welcome: "خوش آمدید",
          searchLocation: " مکان مورد نظر را جستجو کنید",
          mode: "حالت",
          language: "زبان",
          exit: "خروج",
          light: "روشن",
          dark: "تاریک",
        },

        cities: {
          sanfrancisco: "سان فرانسیسکو",
          tehran: "تهران",
          london: "لندن",
        },

        settings: {
          mode: "حالت نمایش",
          light: "روشن",
          dark: "تاریک",
          language: "زبان",
          exit: "خروج",

          lang: {
            en: "انگلیسی",
            fa: "فارسی",
          },
        },

        weather: {
          high: "بیشینه",
          low: "کمینه",

          feelsLike: "{{temp}}° درجه احساس می‌شود ",

          conditions: {
            cloudy: "ابری",
            rainy: "بارانی",
            snowy: "برفی",
            storm: "طوفانی",
            fog: "مه‌آلود",
            clear: "صاف",
          },
        },

        chart: {
          avgMonthlyTemp: "میانگین دمای ماهانه",
        },

        months: {
          jan: "فروردین",
          feb: "اردیبهشت",
          mar: "خرداد",
          apr: "تیر",
          may: "مرداد",
          jun: "شهریور",
          jul: "مهر",
          aug: "آبان",
          sep: "آذر",
          oct: "دی",
          nov: "بهمن",
          dec: "اسفند",
        },

        login: "ورود",
        logout: "خروج",
        name: "نام",
        welcome: "خوش آمدید",

        days: {
          today: "امروز",
        },

        forecast: {
          title: "پیش بینی 5 روز آینده",
        },

        weekdays: {
          today: "امروز",
          mon: "دوشنبه",
          tue: "سه‌شنبه",
          wed: "چهارشنبه",
          thu: "پنج‌شنبه",
          fri: "جمعه",
          sat: "شنبه",
          sun: "یکشنبه",
        },
      },
    },
  },

  lng: "en",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
