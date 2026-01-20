import { ImageType, NewImageInput } from "./FileTypes";
import { TagType, TagTypeType } from "./TagTypes";
import { RoomType } from "./RoomTypes";

export interface CaseType {
  id: string;
  title: string;
  deadlines: string;
  price: number;
  createdAt: string;
  date: Date;
}

export interface FullCaseType extends CaseType {
  images?: ImageType[];
  tags?: Record<TagTypeType, TagType[]>;
  rooms?: RoomType[];
  previewImage?: ImageType;
}

export type CaseImageType = {
  caseId: string;
  imageId: string;
  image: ImageType;
};

export type CaseTypeFilter = "APARTMENT" | "HOUSE" | "COMMERCE";

export type CreateRoomRequest = {
  name: string;
  productName: string;
  description?: string;
  imageIds?: string[];
  newImages?: NewImageInput[];
};

export type CreateCaseRequest = {
  title: string;
  deadlines: string;
  price: number;
  type?: CaseTypeFilter;
  imageIds?: string[];
  newImages?: NewImageInput[];
  previewFromNewImagesIndex?: number;
  previewImageId?: string;
  tagIds?: string[];
  rooms?: CreateRoomRequest[];
};
