"use client";

import { useGlobalContext } from "@/app/context/globalContext";
import { thermometer } from "@/app/utils/Icons";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

function FeelsLike() {
  const { forecast } = useGlobalContext();

  if (!forecast?.main?.feels_like) {
    return <Skeleton className="h-[14rem] w-full rounded-2xl" />;
  }

  const { feels_like, temp_min, temp_max } = forecast.main;

  const feelsLike = Math.round(feels_like);
  const minTemp = Math.round(temp_min);
  const maxTemp = Math.round(temp_max);

  const feelsLikeText = () => {
    const avgTemp = (minTemp + maxTemp) / 2;

    if (feelsLike < avgTemp - 5) {
      return "Feels colder than the actual temperature.";
    }

    if (feelsLike > avgTemp + 5) {
      return "Feels warmer than the actual temperature.";
    }

    return "Feels close to the actual temperature.";
  };

  return (
    <div className="flex min-h-[14rem] flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-md dark:bg-dark-grey">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-semibold">
          <span className="text-red-500">{thermometer}</span>
          Feels Like
        </h2>

        <p className="mt-5 text-5xl font-bold tracking-tight">{feelsLike}°C</p>
      </div>

      <div>
        <p className="text-sm text-white/60">
          Low {minTemp}°C · High {maxTemp}°C
        </p>

        <p className="mt-3 text-base font-medium">{feelsLikeText()}</p>
      </div>
    </div>
  );
}

export default FeelsLike;
