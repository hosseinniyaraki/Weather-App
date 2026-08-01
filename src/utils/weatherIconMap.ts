

import sun from "../assets/icons/sun.svg";
import partlyCloudy from "../assets/icons/Clouady1.svg";
import cloudy from "../assets/icons/Clouady1.svg";
import rain from "../assets/icons/rain.svg";
import thunder from "../assets/icons/thunder.svg";
import snow from "../assets/icons/snow.svg";
import mist from "../assets/icons/mist.svg";


const byIconCode: Record<string, string> = {
  // clear
  "01d": sun,
  "01n": sun,

  // few clouds (partly)
  "02d": partlyCloudy,
  "02n": partlyCloudy,

  // scattered/broken clouds
  "03d": cloudy,
  "03n": cloudy,
  "04d": cloudy,
  "04n": cloudy,

  // rain/drizzle
  "09d": rain,
  "09n": rain,
  "10d": rain,
  "10n": rain,

  // thunderstorm
  "11d": thunder,
  "11n": thunder,

  // snow
  "13d": snow,
  "13n": snow,

  // mist/fog/etc
  "50d": mist,
  "50n": mist,
};


const byMain: Record<string, string> = {
  Clear: sun,
  Clouds: cloudy,
  Rain: rain,
  Drizzle: rain,
  Thunderstorm: thunder,
  Snow: snow,
  Mist: mist,
  Smoke: mist,
  Haze: mist,
  Dust: mist,
  Fog: mist,
  Sand: mist,
  Ash: mist,
  Squall: mist,
  Tornado: mist,
};


export function getLocalWeatherIcon(opts: { icon?: string; main?: string }) {
  const { icon, main } = opts;

  if (icon && byIconCode[icon]) return byIconCode[icon];

  if (main && byMain[main]) return byMain[main];

  return partlyCloudy;
}
