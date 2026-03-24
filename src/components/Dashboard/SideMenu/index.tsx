import { ContentMenu } from "./components/ContentMenu";
import { Row } from "./components/Row";
import { RiMultiImageFill as ImgIcon, RiDashboardFill } from "@remixicon/react";
import { RiSettings4Line as Gear } from "@remixicon/react";

export function SideMenu() {
  return (
    <aside className="size-full p-2 hidden sm:block relative">
      <ul className="bg-primary/20 text-primary-900 font-normal font-title size-full flex flex-col p-5 rounded-3xl *:capitalize text-xl gap-y-5">
        <a href="/dashboard">
          <Row>
            <RiDashboardFill className="size-8 " />
            <h1 className="font-bold text-2xl uppercase">Admin Panel</h1>
          </Row>
        </a>
        <Row>
          <ImgIcon className="size-7" />
          <span>Imagenes</span>
        </Row>
        <ContentMenu />
      </ul>
      <a
        href="/dashboard/settings"
        className="cursor-pointer absolute bottom-5 left-5 "
      >
        <Gear className="size-9 bg-primary/20 rounded-full text-primary p-1 pointer-events-none" />
      </a>
    </aside>
  );
}
