// import { NextRequest, NextResponse } from "next/server";

// export async function GET(req: NextRequest) {
//   try {
//     const apiKey = process.env.OPENWEATHERMAP_API_KEY;

//     const searchParams = req.nextUrl.searchParams;
//     const lat = searchParams.get("lat");
//     const lon = searchParams.get("lon");

//     const fiveDayUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

//     const fiveDayRes = await fetch(fiveDayUrl, {
//       next: { revalidate: 3600 },
//     });

//     const fiveDayData = await fiveDayRes.json();

//     return NextResponse.json(fiveDayData);
//   } catch (error) {
//     console.log("Error in getting five day forecast data", error);
//     return new Response("Error in getting five day forecast data", {
//       status: 500,
//     });
//   }
// }

import { NextRequest, NextResponse } from "next/server";

export const revalidate = 3600; // cache this route for 1 hour

export async function GET(req: NextRequest) {
  try {
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Missing OpenWeatherMap API key" }, { status: 500 });
    }

    const searchParams = req.nextUrl.searchParams;
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");

    if (!lat || !lon) {
      return NextResponse.json({ error: "Latitude and longitude are required" }, { status: 400 });
    }

    const fiveDayUrl = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const fiveDayRes = await fetch(fiveDayUrl, {
      next: { revalidate: 3600 },
    });

    if (!fiveDayRes.ok) {
      return NextResponse.json({ error: "Failed to fetch five day forecast" }, { status: fiveDayRes.status });
    }

    const fiveDayData = await fiveDayRes.json();

    return NextResponse.json(fiveDayData, {
      headers: {
        "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.log("Error in getting five day forecast data", error);

    return NextResponse.json({ error: "Error in getting five day forecast data" }, { status: 500 });
  }
}
