import axios from "axios";
import {
  FullCaseType,
  CreateCaseRequest,
  CaseTypeFilter,
} from "@/components/shared/types/CaseTypes";

export const getCases = async (
  page: number,
  limit: number,
  include: string[],
  type?: CaseTypeFilter
): Promise<FullCaseType[]> => {
  if (typeof window === "undefined") {
    const { getApiUrl } = await import("@/lib/utils");
    const apiUrl = getApiUrl();
    const { data } = await axios.get<FullCaseType[]>(`${apiUrl}/case`, {
      params: {
        page,
        limit,
        include: include.join(","),
        ...(type ? { type } : {}),
      },
    });
    return data;
  } else {
    const { data } = await axios.get<FullCaseType[]>(`/api/case`, {
      params: {
        page,
        limit,
        include: include.join(","),
        ...(type ? { type } : {}),
      },
    });
    return data;
  }
};

export const getCase = async (id: string): Promise<FullCaseType> => {
  if (typeof window === "undefined") {
    const { getApiUrl } = await import("@/lib/utils");
    const apiUrl = getApiUrl();
    const { data } = await axios.get<FullCaseType>(`${apiUrl}/case/${id}`, {
      params: { include: "images,tags,rooms" },
    });
    return data;
  } else {
    const { data } = await axios.get<FullCaseType>(`/api/case/${id}`, {
      params: { include: "images,tags,rooms" },
    });
    return data;
  }
};

export const getCaseCount = async (): Promise<{
  all: number;
  apartment: number;
  house: number;
  commerce: number;
}> => {
  if (typeof window === "undefined") {
    const { getApiUrl } = await import("@/lib/utils");
    const apiUrl = getApiUrl();
    const { data } = await axios.get<{
      all: number;
      apartment: number;
      house: number;
      commerce: number;
    }>(`${apiUrl}/case/count`);
    return data;
  } else {
    const { data } = await axios.get<{
      all: number;
      apartment: number;
      house: number;
      commerce: number;
    }>(`/api/case/count`);
    return data;
  }
};

export const createCase = async (
  payload: CreateCaseRequest
): Promise<FullCaseType> => {
  // Use Next.js proxy route to avoid CORS on client
  const response = await axios.post<FullCaseType>(`/api/case`, payload);
  return response.data;
};
