import { MainHeader } from "./components/MainHeader";
import { BodyEditor } from "./components/BodyEditor";
export function TextEditor() {
  return (
    <>
      <div className="px-4 flex flex-col my-2 relative">
        <MainHeader className="mb-5" />
        <BodyEditor />
      </div>
    </>
  );
}
