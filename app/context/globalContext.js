import axios from "axios";
import React, { useContext, createContext, useState, useEffect } from "react";
import defaultStates from "../utils/defaultStates";
import { debounce } from "lodash";

const GlobalContext = createContext();
const GlobalContextUpdate = createContext();

export const GlobalContextProvider = ({ children }) => {
  const [forecast, setForecast] = useState({});
  const [geoCodedList, setGeoCodedList] = useState(defaultStates);
  const [inputValue, setInputValue] = useState("");
  const [activeCityCoords, setActiveCityCoords] = useState(null);
  const [airQuality, setAirQuality] = useState({});
  const [fiveDayForecast, setFiveDayForecast] = useState({});
  const [uvIndex, setUvIndex] = useState({});
  const [advice, setAdvice] = useState("");

  // Fetch weather forecast
  // const fetchForecast = async (lat, lon) => {
  //   try {
  //     const res = await axios.get(`/api/weather?lat=${lat}&lon=${lon}`);
  //     setForecast(res.data);
  //   } catch (error) {
  //     console.error("Error fetching forecast data: ", error.message);
  //   }
  // };

  // // Fetch air quality
  // const fetchAirQuality = async (lat, lon) => {
  //   try {
  //     // const res = await axios.get(`api/pollution?lat=${lat}&lon=${lon}`);
  //     const res = await axios.get(`/api/pollution?lat=${lat}&lon=${lon}`);
  //     setAirQuality(res.data);
  //   } catch (error) {
  //     console.error("Error fetching air quality data: ", error.message);
  //   }
  // };

  // // Fetch five-day forecast
  // const fetchFiveDayForecast = async (lat, lon) => {
  //   try {
  //     // const res = await axios.get(`api/fiveday?lat=${lat}&lon=${lon}`);
  //     const res = await axios.get(`/api/fiveday?lat=${lat}&lon=${lon}`);

  //     setFiveDayForecast(res.data);
  //   } catch (error) {
  //     console.error("Error fetching five day forecast data: ", error.message);
  //   }
  // };

  // // Fetch UV index
  // const fetchUvIndex = async (lat, lon) => {
  //   try {
  //     // const res = await axios.get(`api/uv?lat=${lat}&lon=${lon}`);
  //     const res = await axios.get(`/api/uv?lat=${lat}&lon=${lon}`);
  //     setUvIndex(res.data);
  //   } catch (error) {
  //     console.error("Error fetching the UV index: ", error);
  //   }
  // };

  // Fetch geocoded list /api/geocoded?search=${search}
  const fetchGeoCodedList = async (search) => {
    try {
      const res = await axios.get(`/api/geocoded?search=${encodeURIComponent(search)}`);
      setGeoCodedList(res.data);
    } catch (error) {
      console.error("Error fetching geocoded list: ", error.message);
    }
  };

  const fetchAllWeatherData = async (lat, lon) => {
    try {
      const [forecastRes, airQualityRes, fiveDayRes, uvRes] = await Promise.all([axios.get(`/api/weather?lat=${lat}&lon=${lon}`), axios.get(`/api/pollution?lat=${lat}&lon=${lon}`), axios.get(`/api/fiveday?lat=${lat}&lon=${lon}`), axios.get(`/api/uv?lat=${lat}&lon=${lon}`)]);

      setForecast(forecastRes.data);
      setAirQuality(airQualityRes.data);
      setFiveDayForecast(fiveDayRes.data);
      setUvIndex(uvRes.data);
    } catch (error) {
      console.error("Error fetching weather data:", error.message);
    }
  };

  // Handle input
  const handleInput = (e) => {
    setInputValue(e.target.value);
    if (e.target.value === "") {
      setGeoCodedList(defaultStates);
    }
  };

  const generateAdvice = (forecast) => {
    if (!forecast?.main || !forecast?.wind || !forecast?.weather || !forecast?.sys) return;

    const temp = forecast.main.temp;
    const humidity = forecast.main.humidity;
    const wind = forecast.wind.speed;
    const condition = forecast.weather[0]?.main;
    const visibility = forecast.visibility;
    const { sunrise, sunset } = forecast.sys;

    const now = Date.now();
    const isDark = now < sunrise * 1000 || now > sunset * 1000;

    let message = "🌤️ Looks like a pleasant day — enjoy your time outside!";

    // 🌧 Weather conditions
    if (condition === "Rain" || condition === "Drizzle") {
      message = "🌧️ It’s rainy — don’t forget your umbrella!";
    } else if (condition === "Snow") {
      message = "❄️ Snow is falling — stay warm and walk carefully.";
    } else if (condition === "Thunderstorm") {
      message = "⛈️ Stormy weather — best to stay indoors if you can.";
    }

    // 🌡 Temperature
    else if (temp < 5) {
      message = "🥶 It’s freezing — bundle up with warm layers!";
    } else if (temp < 10) {
      message = "🧥 It’s chilly — a jacket will keep you comfortable.";
    } else if (temp > 28) {
      message = "☀️ It’s quite warm — stay hydrated and use sunscreen.";
    }

    // 💨 Wind
    else if (wind > 12) {
      message = "💨 It’s windy — be careful if you're cycling or walking.";
    }

    // 💧 Humidity
    else if (humidity > 80) {
      message = "💦 High humidity — it might feel heavier outside.";
    }

    // 🌫 Visibility
    else if (visibility < 1000) {
      message = "🌫️ Low visibility — take extra care when moving around.";
    }

    // 🌙 Night condition
    if (isDark) {
      message += " 🌙 It’s dark — wear something reflective if you're outside.";
    }

    setAdvice(message);
  };
  // Debounce input for geocoded list
  useEffect(() => {
    const debouncedFetch = debounce((search) => {
      fetchGeoCodedList(search);
    }, 500);

    if (inputValue) {
      debouncedFetch(inputValue);
    }

    return () => debouncedFetch.cancel();
  }, [inputValue]);

  // Use geolocation to get the user's position
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setActiveCityCoords([latitude, longitude]);
        },
        (error) => {
          console.error("Error getting user location: ", error);
          // Set your preferred default big city coordinates here
          setActiveCityCoords([31.5497, 74.3436]); // Example: Lahore, Pakistan
        },
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
      // Fallback to Copenhagen
      setActiveCityCoords([55.6761, 12.5683]);
    }
  }, []);

  // Fetch weather data when activeCityCoords changes
  useEffect(() => {
    if (activeCityCoords) {
      fetchAllWeatherData(activeCityCoords[0], activeCityCoords[1]);
    }
  }, [activeCityCoords]);

  // Generate advice when forecast changes
  useEffect(() => {
    if (forecast?.main) {
      generateAdvice(forecast);
    }
  }, [forecast]);

  return (
    <GlobalContext.Provider
      value={{
        forecast,
        airQuality,
        fiveDayForecast,
        uvIndex,
        geoCodedList,
        inputValue,
        handleInput,
        setActiveCityCoords,
        advice, // Provide advice in context
      }}
    >
      <GlobalContextUpdate.Provider value={{ setActiveCityCoords }}>{children}</GlobalContextUpdate.Provider>
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
export const useGlobalContextUpdate = () => useContext(GlobalContextUpdate);

// 1. input debounce useEffect
// 2. geolocation useEffect
// 3. fetch weather useEffect
// 4. generate advice useEffect
// 5. return Provider
