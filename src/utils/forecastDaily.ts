import type { ForecastResponse } from "../services/weatherApi";


type ForecastListItem = ForecastResponse["list"][number];


export function pickDailyFrom3hForecast(
  list: ForecastResponse["list"]
): ForecastListItem[] {

  const byDate = new Map<string, ForecastListItem>();

  for (const item of list) {
    const d = new Date(item.dt * 1000);


    const key = d.toISOString().slice(0, 10);

    const prev = byDate.get(key);

    if (!prev) {
      byDate.set(key, item);
      continue;
    }

    

    const targetHour = 12;

    const prevHourDiff = Math.abs(
      new Date(prev.dt * 1000).getHours() - targetHour
    );

    const currHourDiff = Math.abs(
      d.getHours() - targetHour
    );

    if (currHourDiff < prevHourDiff) {
      byDate.set(key, item);
    }
  }


  return Array.from(byDate.values()).slice(0, 10);
}
