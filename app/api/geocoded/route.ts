import { NextRequest, NextResponse } from "next/server";

export const revalidate = 86400; // cache city search for 24 hours

export async function GET(req: NextRequest) {
  try {
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Missing API key" }, { status: 500 });
    }

    const searchParams = req.nextUrl.searchParams;
    const city = searchParams.get("search");

    if (!city) {
      return NextResponse.json({ error: "Search city is required" }, { status: 400 });
    }

    // const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=10&appid=${apiKey}`;
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=10&appid=${apiKey}`;
    const res = await fetch(url, {
      next: { revalidate: 86400 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch geocoded data" }, { status: res.status });
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    console.log("Error fetching geocoded data", error);

    return NextResponse.json({ error: "Error fetching geocoded data" }, { status: 500 });
  }
}
