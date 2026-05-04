"use client";
import { useGlobalContext } from "@/app/context/globalContext";
import { calender } from "@/app/utils/Icons";
import { unixToDay } from "@/app/utils/misc";
import { Skeleton } from "@/components/ui/skeleton";

function FiveDayForecast() {
  const { fiveDayForecast } = useGlobalContext();

  if (!fiveDayForecast?.city || !fiveDayForecast?.list) {
    return <Skeleton className="h-[14rem] w-full" />;
  }

  const { city, list } = fiveDayForecast;
  const processData = (
    dailyData: {
      main: { temp_min: number; temp_max: number };
      dt: number;
      weather: { main: string; icon: string }[];
    }[],
  ) => {
    let minTemp = Number.MAX_VALUE;
    let maxTemp = Number.MIN_VALUE;
    let weatherCondition = dailyData[0].weather[0].main;
    let weatherIcon = dailyData[0].weather[0].icon;

    dailyData.forEach((day: { main: { temp_min: number; temp_max: number }; dt: number; weather: { main: string; icon: string }[] }) => {
      if (day.main.temp_min < minTemp) {
        minTemp = day.main.temp_min;
      }
      if (day.main.temp_max > maxTemp) {
        maxTemp = day.main.temp_max;
      }
    });

    return {
      day: unixToDay(dailyData[0].dt),
      minTemp: Math.round(minTemp),
      maxTemp: Math.round(maxTemp),
      weatherCondition,
      weatherIcon,
    };
  };

  const dailyForecasts = [];

  for (let i = 0; i < 40; i += 8) {
    const dailyData = list.slice(i, i + 8);
    dailyForecasts.push(processData(dailyData));
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-md dark:bg-dark-grey">
      <h2 className="mb-5 flex items-center gap-2 text-xl font-semibold md:text-2xl">
        <span className="text-yellow-400">{calender}</span>
        5-Day Forecast for {city.name}
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {dailyForecasts.map((day, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:-translate-y-1 hover:bg-white/10">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-lg font-semibold">{day.day}</p>

              <img src={`https://openweathermap.org/img/wn/${day.weatherIcon}@2x.png`} alt={day.weatherCondition} className="h-12 w-12" />
            </div>

            <p className="mb-4 text-sm text-white/60">{day.weatherCondition}</p>

            <div className="mb-3 h-2 rounded-full bg-white/10">
              <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-cyan-400 via-green-400 to-yellow-300" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-white/50">Low</p>
                <p className="text-xl font-bold">{day.minTemp}°</p>
              </div>

              <div className="text-right">
                <p className="text-xs text-white/50">High</p>
                <p className="text-xl font-bold">{day.maxTemp}°</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FiveDayForecast;
