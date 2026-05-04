// import axios from "axios";
// import { NextRequest, NextResponse } from "next/server";

// export async function GET(req: NextRequest) {
//   try {
//     const searchParams = req.nextUrl.searchParams;
//     const lat = searchParams.get("lat");
//     const lon = searchParams.get("lon");

//     const apiKey = process.env.OPENWEATHERMAP_API_KEY;

//     const url = `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

//     const res = await axios.get(url);

//     return NextResponse.json(res.data);
//   } catch (error) {
//     console.log("Error in getting pollusion data ", error);
//     return new Response("Error fetching pollution data", { status: 500 });
//   }
// }

import { NextRequest, NextResponse } from "next/server";

export const revalidate = 1800; // 30 minutes cache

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

    const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    const res = await fetch(url, {
      next: { revalidate: 1800 }, // cache for 30 mins
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch pollution data" }, { status: res.status });
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    console.log("Error in getting pollution data", error);

    return NextResponse.json({ error: "Error fetching pollution data" }, { status: 500 });
  }
}
