import { NextResponse } from "next/server";
import { getApiUrl } from "@/lib/utils";

export async function GET(req: Request) {
  try {
    const apiUrl = getApiUrl();
    const { searchParams } = new URL(req.url);
    const url = new URL(`${apiUrl}/case`);
    const allowedParams = ["page", "limit", "include", "type"];
    allowedParams.forEach((key) => {
      const value = searchParams.get(key);
      if (value !== null) {
        url.searchParams.set(key, value);
      }
    });
    const res = await fetch(url.toString(), { cache: "no-store" });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch cases" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const apiUrl = getApiUrl();
    const body = await req.json();
    const res = await fetch(`${apiUrl}/case`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create case" },
      { status: 500 }
    );
  }
}
