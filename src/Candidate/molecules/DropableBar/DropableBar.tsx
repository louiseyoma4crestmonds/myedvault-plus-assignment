import { useState } from "react";
import classNames from "classnames";
import CircleArrowDown from "src/Candidate/atoms/Icons/CircleArrowDown";
import { DropableBarProps } from "./DropableBar.types";

import styles from "./DropableBar.module.css";

function DropableBar(props: DropableBarProps) {
  const { variant = "item", width = "normal" } = props;
  const [collapsed, setCollapsed] = useState(false);

  const DropableBarClassName = classNames({
    [styles.DropableBar]: true,
    [styles.fullWidth]: width === "full",
    [styles.normalWidth]: width === "normal",
    [styles.DropableBarHeading]: variant === "heading",
    [styles.DropableBarItem]: variant === "item",
  });
  const DropableBarChildClassName = classNames({
    [styles.DropableBarChild]: collapsed === false,
    [styles.collapsedDropableBarChild]: collapsed === true,
  });

  const collapseChild = () => {
    setCollapsed(!collapsed);
  };

  return (
    <div>
      <div className={DropableBarClassName}>
        <div
          className="flex justify-between mr-2"
          tabIndex={0}
          role="button"
          onKeyPress={() => {}}
          onClick={collapseChild}
        >
          <div className={styles.DropableBarHeading}>{props.barText}</div>
          <div>
            <CircleArrowDown />
          </div>
        </div>
        <div className={DropableBarChildClassName}>{props.children}</div>
      </div>
    </div>
  );
}

export default DropableBar;
