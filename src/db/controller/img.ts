import { ImgModel } from "@db/imgs.shema";
import type { ImageUpload, ImgDB } from "@db/types";
class ImageDB {
  async addRegistre(new_register: Omit<ImgDB, "createdAt">) {
    if (!global.mongoose) new Error("No connection to db");
    const img_db = new ImgModel({ ...new_register });
    const saved_img = await img_db.save();
    return saved_img;
  }
  async uploadImage(new_image: ImageUpload) {
    try {
      const img = await new_image.upload();
      await this.addRegistre(img);
    } catch (err) {
      console.error(err);
    }
  }
  async getAllImages() {
    return await ImgModel.aggregate([
      {
        $group: {
          _id: {
            $ifNull: ["$parent", "trash"],
          },
          imgs: {
            $push: {
              sizeBytes: "$sizeBytes",
              height: "$height",
              width: "$width",
              src: "$src",
              createdAt: "$createdAt",
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          parent: "$_id",
          imgs: 1,
        },
      },
    ]);
  }
}
export default new ImageDB();
