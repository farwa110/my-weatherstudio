"use client";
import { useGlobalContext } from "@/app/context/globalContext";
import { people } from "@/app/utils/Icons";
import { formatNumber } from "@/app/utils/misc";
import { Skeleton } from "@/components/ui/skeleton";

function Population() {
  const { fiveDayForecast } = useGlobalContext();

  if (!fiveDayForecast?.city) {
    return <Skeleton className="h-[14rem] w-full rounded-2xl" />;
  }

  const { city } = fiveDayForecast;

  return (
    <div className="flex min-h-[14rem] flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-md dark:bg-dark-grey">
      <div>
        <h2 className="flex items-center gap-2 text-2xl font-semibold">
          <span className="text-blue-400">{people}</span>
          Population
        </h2>

        {/* <p className="mt-5 text-4xl font-bold tracking-tight">{formatNumber(city.population)}</p> */}
        <p className="pt-4 text-3xl font-medium">{city.population ? formatNumber(city.population) : "Not available"}</p>
      </div>

      <p className="text-sm text-white/60">Latest population data for {city.name}.</p>
    </div>
  );
}

export default Population;
