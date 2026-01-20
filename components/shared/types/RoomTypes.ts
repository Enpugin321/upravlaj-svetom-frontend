import { ImageType } from "./FileTypes";

export interface RoomType {
  id: string;
  name: string;
  productName: string;
  description: string;

  images?: RoomImageType[];

  caseId: string;

  createdAt: string;
}

type RoomImageType = {
  roomId: string;
  imageId: string;
  image: ImageType;
};
