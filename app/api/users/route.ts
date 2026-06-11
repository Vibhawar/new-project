import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const city =
    request.nextUrl.searchParams.get("city") || "Mumbai";

  const conditions = [
    "Sunny",
    "Cloudy",
    "Rainy",
    "Clear",
  ];

  return NextResponse.json({
    city,
    temperature: Math.floor(Math.random() * 15) + 25,
    condition:
      conditions[Math.floor(Math.random() * conditions.length)],
    humidity: Math.floor(Math.random() * 40) + 40,
    wind: Math.floor(Math.random() * 15) + 5,
    visibility: Math.floor(Math.random() * 10) + 5,
  });
}