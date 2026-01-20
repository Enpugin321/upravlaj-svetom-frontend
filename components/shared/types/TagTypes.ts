export interface TagType {
  id: string;
  label: string;
  type: TagTypeType;
  createdAt: string;
}

export type TagTypeType = "PRODUCT" | "CONTROL_METHOD" | "TYPE_OF_WORK";
