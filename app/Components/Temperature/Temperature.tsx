"use client";

import React, { useEffect, useState } from "react";
import { useGlobalContext } from "@/app/context/globalContext";
import { navigation } from "@/app/utils/Icons";

import moment from "moment";

function Temperature() {
  const { forecast } = useGlobalContext();

  const [localTime, setLocalTime] = useState<string>("");
  const [currentDay, setCurrentDay] = useState<string>("");
  const [videoSrc, setVideoSrc] = useState<string>("/videos/sunny.mp4");

  useEffect(() => {
    if (!forecast?.timezone || !forecast?.weather?.[0]) return;

    const interval = setInterval(() => {
      const localMoment = moment().utcOffset(forecast.timezone / 60);

      setLocalTime(localMoment.format("HH:mm:ss"));
      setCurrentDay(localMoment.format("dddd"));

      const weatherMain = forecast.weather[0].main;

      if (weatherMain === "Rain") setVideoSrc("/videos/rain.mp4");
      else if (weatherMain === "Drizzle") setVideoSrc("/videos/drizzle.mp4");
      else if (weatherMain === "Snow") setVideoSrc("/videos/snow.mp4");
      else if (weatherMain === "Clouds") setVideoSrc("/videos/cloudy.mp4");
      else if (weatherMain === "Clear") setVideoSrc("/videos/sunny.mp4");
      else setVideoSrc("/videos/default.mp4");
    }, 1000);

    return () => clearInterval(interval);
  }, [forecast]);

  if (!forecast || !forecast.main || !forecast.weather?.[0]) {
    return <div>Loading...</div>;
  }

  const { main, name, weather } = forecast;
  const { description } = weather[0];

  // const temp = kelvinToCelsius(main.temp);
  // const minTemp = kelvinToCelsius(main.temp_min);
  // const maxTemp = kelvinToCelsius(main.temp_max);
  const temp = Math.round(main.temp);
  const minTemp = Math.round(main.temp_min);
  const maxTemp = Math.round(main.temp_max);

  return (
    <div className="relative w-full h-[400px] overflow-hidden rounded-lg shadow-lg">
      <video className="absolute top-0 left-0 w-full h-full object-cover" autoPlay loop muted src={videoSrc} />

      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-between p-2 text-white z-10">
        <div className="flex justify-between items-center">
          <p className="text-xl font-bold flex gap-1">
            <span>{name}</span>
            <span>{navigation}</span>
          </p>

          <p className="flex gap-2">
            <span>{currentDay}</span>
            <span>{localTime}</span>
          </p>
        </div>

        <p className="py-10 text-7xl font-bold self-center">{temp}°</p>

        <div className="flex flex-col items-center">
          <p className="capitalize">{description}</p>
          <p>
            Low: {minTemp}° | High: {maxTemp}°
          </p>
        </div>
      </div>
    </div>
  );
}

export default Temperature;
