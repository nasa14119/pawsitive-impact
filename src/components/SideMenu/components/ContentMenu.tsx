import { Row } from "@components/SideMenu/components/Row";
import { RiArrowRightSLine } from "@remixicon/react";
import { useState } from "react";
import { tw } from "src/utils";

export function ContentMenu() {
  const [isOpen, setState] = useState(false);
  return (
    <Row
      onClick={() => setState((prev) => !prev)}
      className="cursor-pointer select-none"
    >
      <RiArrowRightSLine
        className={tw("size-8 transition-all duration-200 ease-out", {
          "rotate-90": isOpen,
        })}
      />
      <span>Contenido</span>
    </Row>
  );
}
