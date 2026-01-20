import axios from "axios";
import type { TagType } from "@/components/shared/types/TagTypes";

export async function getTags(): Promise<TagType[]> {
  // Use Next.js proxy route to avoid CORS
  const { data } = await axios.get<TagType[]>(`/api/tag`);
  return data;
}


