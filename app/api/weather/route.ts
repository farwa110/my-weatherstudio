import { NextRequest, NextResponse } from "next/server";

export const revalidate = 600; // 10 minutes cache

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;

    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");

    const apiKey = process.env.OPENWEATHERMAP_API_KEY;

    if (!lat || !lon) {
      return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: "Missing API key" }, { status: 500 });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const res = await fetch(url, {
      next: { revalidate: 600 }, // cache 10 min
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch weather data" }, { status: res.status });
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    console.log("Error fetching weather data", error);

    return NextResponse.json({ error: "Error fetching weather data" }, { status: 500 });
  }
}

// import axios from "axios";
// import { NextRequest, NextResponse } from "next/server";

// export async function GET(req: NextRequest) {
//   try {
//     const apiKey = process.env.OPENWEATHERMAP_API_KEY;
//     console.log("API key exists:", !!apiKey);

//     const searchParams = req.nextUrl.searchParams;
//     const lat = searchParams.get("lat");
//     const lon = searchParams.get("lon");

//     if (!apiKey) {
//       return NextResponse.json({ error: "Missing API key" }, { status: 500 });
//     }

//     const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

//     const res = await axios.get(url);

//     return NextResponse.json(res.data);
//   } catch (error: any) {
//     console.log("OpenWeather error:", error.response?.data || error.message);

//     return NextResponse.json({ error: error.response?.data || error.message }, { status: 500 });
//   }
// }
