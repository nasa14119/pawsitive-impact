import type { ObjectId } from "mongoose";
export interface ImgDB {
  createdAt: Date;
  sizeBytes: number;
  height: number;
  width: number;
  src: string;
  parent?: null | ObjectId;
}
export interface ContentType {
  createdAt: Date;
  flags: {
    version: "draft" | "publish" | "archive";
  };
  desc?: string;
  date: Date | null;
}
export interface ImageUpload {
  upload(): Promise<Omit<ImgDB, "createdAt">>;
}
