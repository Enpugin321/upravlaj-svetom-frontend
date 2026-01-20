import axios from "axios";
import type { ImageType } from "@/components/shared/types/FileTypes";

export async function getImages({
  page = 1,
  limit = 10,
  alt = "",
}: {
  page?: number;
  limit?: number;
  alt?: string;
}): Promise<ImageType[]> {
  const { data } = await axios.get<ImageType[]>(
    `/api/image?page=${page}&limit=${limit}&alt=${alt}`
  );
  return data;
}

export async function countImages({
  alt = "",
}: {
  alt?: string;
}): Promise<number> {
  const { data } = await axios.get<{ count: number }>(`/api/image/count`, {
    params: { alt },
  });
  return data.count;
}
