import React, { useEffect, useState } from "react";
// import styles from "./ButtonedNav.module.css";
import Button from "src/Candidate/atoms/Button";
import { ButtonedNavProps } from "./ButtonedNav.types";

function ButtonedNav(props: ButtonedNavProps): JSX.Element {
  const {
    id,
    selectOptions,
    getSelectedButton,
    buttonSize = "full",
    horizontalScrollTarget,
  } = props;
  const [activeButton, setActiveButton] = useState(selectOptions[0]);

  useEffect(() => {
    getSelectedButton(activeButton);
  }, [activeButton]);

  useEffect(() => {
    if (activeButton === undefined) {
      setActiveButton(selectOptions[0]);
    }
  });

  return (
    <div id={id} className={"w-screen flex gap-x-2 capitalize shadow "}>
      {selectOptions.map((button: string) => (
        <div
          ref={horizontalScrollTarget}
          onClick={() => {
            setActiveButton(button);
            getSelectedButton(button);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={() => {
            setActiveButton(button);
            getSelectedButton(activeButton);
          }}
        >
          {button === activeButton ? (
            <Button variant="primaryBlue500" width={buttonSize}>
              <span className="block w-full text-center truncate">
                {button}
              </span>
            </Button>
          ) : (
            <Button variant="secondaryBlue500" width={buttonSize}>
              <span className="block w-full text-center truncate">
                {button}
              </span>
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
export default ButtonedNav;
