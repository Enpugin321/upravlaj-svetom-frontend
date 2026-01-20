import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getApiUrl(): string {
  if (typeof window === "undefined") {
    if (!process.env.API_URL) {
      throw new Error("API_URL is not defined in server environment");
    }
    return process.env.API_URL;
  } else {
    if (!process.env.NEXT_PUBLIC_API_URL) {
      throw new Error(
        "NEXT_PUBLIC_API_URL is not defined in client environment"
      );
    }
    return process.env.NEXT_PUBLIC_API_URL;
  }
}

export function priceToText(price: number): string {
  if (price >= 1_000_000) {
    const millions = price / 1_000_000;
    const formatted =
      millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1);
    return `${formatted} млн р.`;
  }

  if (price >= 1_000) {
    const thousands = price / 1_000;
    const formatted =
      thousands % 1 === 0 ? thousands.toFixed(0) : thousands.toFixed(1);
    return `${formatted} тыс. р.`;
  }

  return `${price} р.`;
}
