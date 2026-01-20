import { NextResponse } from "next/server";
import { getApiUrl } from "@/lib/utils";

export async function GET(req: Request) {
  try {
    const apiUrl = getApiUrl();
    const { searchParams } = new URL(req.url);
    const url = new URL(`${apiUrl}/image/count`);
    const allowedParams = ["alt"];
    allowedParams.forEach((key) => {
      const value = searchParams.get(key);
      // Передаём alt даже если он пустой, чтобы соответствовать семантике ?alt
      if (value !== null) {
        url.searchParams.set(key, value);
      }
    });
    const res = await fetch(url.toString(), { cache: "no-store" });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch images count" },
      { status: 500 }
    );
  }
}
