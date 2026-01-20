import { NextResponse } from "next/server";
import { getApiUrl } from "@/lib/utils";

export async function GET() {
  try {
    const apiUrl = getApiUrl();
    const res = await fetch(`${apiUrl}/tag`, {
      // Always fetch fresh for admin use
      cache: "no-store",
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tags" },
      { status: 500 }
    );
  }
}





