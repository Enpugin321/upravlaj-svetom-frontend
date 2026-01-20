export interface ImageType {
  id: string;
  url: string;
  alt: string;
  createdAt: string;
}

export type NewImageInput = {
  url: string;
  alt: string;
};
