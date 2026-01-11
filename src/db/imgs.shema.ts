import type { ImgDB } from "@db/types";
import { model, Schema } from "mongoose";
const imgSchema = new Schema<ImgDB>(
  {
    parent: { type: Schema.Types.ObjectId, default: null },
    sizeBytes: { type: Number, required: true },
    height: { type: Number, required: true },
    width: { type: Number, required: true },
    src: { type: String, required: true },
  },
  { timestamps: true }
);
export const ImgModel = model("imgs", imgSchema);
