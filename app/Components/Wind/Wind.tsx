"use client";
import { useGlobalContext } from "@/app/context/globalContext";
import { wind } from "@/app/utils/Icons";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import React from "react";

function Wind() {
  const { forecast } = useGlobalContext();

  const windSpeed = forecast?.wind?.speed;
  const windDir = forecast?.wind?.deg;

  if (windSpeed === undefined || windDir === undefined) {
    return <Skeleton className="h-[14rem] w-full rounded-2xl" />;
  }

  return (
    <div className="flex min-h-[14rem] flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-md dark:bg-dark-grey">
      <h2 className="flex items-center gap-2 text-2xl font-semibold">{wind} Wind</h2>

      <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
        <Image src="/compass_body.svg" alt="compass" width={112} height={112} className="dark:invert" />

        <Image
          src="/compass_arrow.svg"
          alt="wind direction"
          className="absolute left-1/2 top-1/2 h-16 w-auto origin-center transition-transform duration-500 dark:invert"
          style={{
            transform: `translate(-50%, -50%) rotate(${windDir}deg)`,
          }}
          width={16}
          height={64}
        />

        <p className="absolute text-sm font-bold">{Math.round(windSpeed)} m/s</p>
      </div>
    </div>
  );
}

export default Wind;
