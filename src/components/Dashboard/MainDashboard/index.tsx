import { DropZone } from "@components/Dashboard/ImageUpload/components/DropZone";
import { DropZoneUI } from "@components/Dashboard/ImageUpload/components/DropZoneUI";
import { NewContent } from "@components/Dashboard/MainDashboard/components/NewContent";
import { ImagesDisplay } from "@components/Dashboard/ImageUpload/components/ImagesDisplay";
import { DropZoneInfo } from "@components/Dashboard/ImageUpload/components/DropZoneInfo";
import { DeleteSelection } from "@components/Dashboard/ImageUpload/components/DeleteSelection";
import { LoadingComponent } from "@components/LoadingTooltip/LoadingComponent";
import { TextEditor } from "@components/Dashboard/TextEditor";

export function MainDashboard() {
  return (
    <div>
      <TextEditor />
      <NewContent />
      <DropZoneInfo />
      <ImagesDisplay />
      <DropZone>
        <DropZoneUI />
      </DropZone>
      <LoadingComponent className="left-[minmax(300px,25vw)] " />
      <DeleteSelection />
    </div>
  );
}
