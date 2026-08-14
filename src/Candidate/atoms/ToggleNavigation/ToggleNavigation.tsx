import { useState } from "react";
import styles from "./ToggleNavigation.module.css";

function ToggleNavigation({
  isActive,
  onClick,
}: {
  isActive: boolean;
  onClick: () => void;
}) {
  const [isChecked, setIsChecked] = useState(isActive);

  const onChangeHandler = () => {
    setIsChecked(!isChecked);
    onClick();
  };

  return (
    <label className={styles.toggleNavigation} htmlFor="toggle">
      <span className="sr-only">Toggle Navigation</span>
      <input
        id="toggle"
        type="checkbox"
        className={styles.toggleNavigationTrigger}
        checked={isChecked}
        onChange={onChangeHandler} // Use onChange instead of onClick
      />
      <div className={styles.toggleNavigationMenu} />
    </label>
  );
}

export default ToggleNavigation;
