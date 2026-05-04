"use client";
import React from "react";
import { useGlobalContext } from "@/app/context/globalContext";
import { clearSky, cloudy, drizzleIcon, rain, snow } from "@/app/utils/Icons";
import { Skeleton } from "@/components/ui/skeleton";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import moment from "moment";

function DailyForecast() {
  const { forecast, fiveDayForecast } = useGlobalContext();

  if (!forecast?.weather || !fiveDayForecast?.city || !fiveDayForecast?.list?.length) {
    return <Skeleton className="h-[14rem] w-full rounded-2xl" />;
  }

  const { weather } = forecast;
  const { list } = fiveDayForecast;

  const todayString = new Date().toISOString().split("T")[0];

  const todaysForecast = list.filter((item: { dt_txt: string }) => item.dt_txt.startsWith(todayString));

  if (todaysForecast.length < 1) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <p className="text-white/60">No hourly forecast available for today.</p>
      </div>
    );
  }

  const { main: weatherMain } = weather[0];

  const getIcon = () => {
    switch (weatherMain) {
      case "Drizzle":
        return drizzleIcon;
      case "Rain":
        return rain;
      case "Snow":
        return snow;
      case "Clear":
        return clearSky;
      case "Clouds":
        return cloudy;
      default:
        return clearSky;
    }
  };

  return (
    <div className="col-span-full rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-md dark:bg-dark-grey xl:col-span-2">
      <h2 className="mb-4 text-2xl font-semibold">Today&apos;s Forecast</h2>

      <Carousel>
        <CarouselContent>
          {todaysForecast.map((item: { dt_txt: string; main: { temp: number } }) => (
            <CarouselItem key={item.dt_txt} className="basis-[8rem] cursor-grab">
              <div className="flex min-h-[10rem] flex-col items-center justify-between rounded-xl bg-black/20 p-4">
                <p className="text-sm text-white/60">
                  {new Date(item.dt_txt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>

                <div className="text-3xl">{getIcon()}</div>

                <p className="text-xl font-bold">{Math.round(item.main.temp)}°C</p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
    </div>
  );
}

export default DailyForecast;
