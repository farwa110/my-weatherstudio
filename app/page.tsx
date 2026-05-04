"use client";
import Image from "next/image";
import dynamic from "next/dynamic";
import AirPollution from "./Components/AirPollution/AirPollution";
import DailyForecast from "./Components/DailyForecast/DailyForecast";
import FeelsLike from "./Components/FeelsLike/FeelsLike";
import Humidity from "./Components/Humidity/Humidity";
// import Mapbox from './Components/Mapbox/Mapbox';
import Navbar from "./Components/Navbar";
import Population from "./Components/Population/Population";
import Pressure from "./Components/Pressure/Pressure";
import Sunset from "./Components/Sunset/Sunset";
import Temperature from "./Components/Temperature/Temperature";
import UvIndex from "./Components/UvIndex/UvIndex";
import Visibility from "./Components/Visibility/Visibility";
import Wind from "./Components/Wind/Wind";
import defaultStates from "./utils/defaultStates";
import FiveDayForecast from "./Components/FiveDayForecast/FiveDayForecast";
import { useGlobalContextUpdate } from "./context/globalContext";
const Mapbox = dynamic(() => import("./Components/Mapbox/Mapbox"), {
  ssr: false, // This prevents Next.js from rendering the component server-side
});
export default function Home() {
  const { setActiveCityCoords } = useGlobalContextUpdate();

  const getClickedCityCords = (lat: number, lon: number) => {
    setActiveCityCoords([lat, lon]);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 lg:px-8">
      <Navbar />

      <div className="space-y-5 pb-4">
        {/* Hero */}
        <Temperature />

        {/* Forecast full row */}
        <FiveDayForecast />

        {/* Weather cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <div className="sm:col-span-2">
            <AirPollution />
          </div>

          <Sunset />
          <Wind />
          <UvIndex />
          <FeelsLike />
          <Humidity />
          <Visibility />
          <Pressure />
          <Population />
          <DailyForecast />
        </section>

        {/* Map + cities */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          {/* <div className="overflow-hidden rounded-2xl lg:col-span-3"> */}
          <div className="h-[500px] lg:h-[600px] overflow-hidden rounded-2xl lg:col-span-3">
            <Mapbox />
          </div>

          {/* <aside className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md dark:bg-dark-grey"> */}
          <aside className="h-[500px] lg:h-[600px] overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md dark:bg-dark-grey">
            <h2 className="mb-4 font-semibold">Top Large Cities</h2>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {defaultStates.map((state, index) => (
                // <button key={index} type="button" onClick={() => getClickedCityCords(state.lat, state.lon)} className="rounded-xl border border-white/10 px-5 py-4 text-left transition hover:bg-white/10">
                //   {state.name}
                // </button>
                <button key={index} type="button" onClick={() => getClickedCityCords(state.lat, state.lon)} className="flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 text-left transition hover:bg-white/10 hover:scale-[1.02]">
                  <span className="text-2xl">{state.flag}</span>

                  <span>
                    <span className="block font-medium">{state.name}</span>
                    <span className="block text-sm text-white/50">{state.country}</span>
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </section>
      </div>

      <footer className="flex w-full justify-center py-4 pb-8">
        <div className="flex w-full flex-wrap items-center justify-between gap-5 text-[10px] text-gray-500 dark:text-gray-400 sm:text-xs md:text-sm">
          <a href="https://farwa-frontenddeveloper.vercel.app/" target="_blank" className="text-center">
            Design and Developed by Farwa Rizvi
          </a>

          <p className="text-center">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
