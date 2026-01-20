import { NextResponse } from "next/server";
import { getApiUrl } from "@/lib/utils";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const apiUrl = getApiUrl();
    const { searchParams } = new URL(req.url);
    const url = new URL(`${apiUrl}/case/${id}`);
    const include = searchParams.get("include");
    if (include !== null) {
      url.searchParams.set("include", include);
    }
    const res = await fetch(url.toString(), { cache: "no-store" });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch case" },
      { status: 500 }
    );
  }
}
