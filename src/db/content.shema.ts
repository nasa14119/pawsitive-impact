import type { ContentType } from "@db/types";
import { model, Schema } from "mongoose";

const contentSchema = new Schema<Omit<ContentType, "createdAt">>(
  {
    desc: { type: String, default: "" },
    date: { type: Date, default: null },
    flags: {
      version: {
        type: String,
        default: "draft",
      },
    },
  },
  { timestamps: true }
);
export const ContentModel = model("posts", contentSchema);
