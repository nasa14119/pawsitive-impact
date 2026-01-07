import { ContentMenu } from "@components/SideMenu/components/ContentMenu";
import { Row } from "./components/Row";
import { RiMultiImageFill as ImgIcon } from "@remixicon/react";
export function SideMenu() {
  return (
    <aside className="size-full p-2 hidden sm:block">
      <ul className="bg-primary/20 text-primary-900 font-normal font-title size-full flex flex-col p-5 rounded-3xl *:capitalize text-xl">
        <h1 className="font-bold text-2xl">Admin Panel</h1>
        <Row>
          <ImgIcon className="size-7" />
          <span>Imagenes</span>
        </Row>
        <ContentMenu />
      </ul>
    </aside>
  );
}
