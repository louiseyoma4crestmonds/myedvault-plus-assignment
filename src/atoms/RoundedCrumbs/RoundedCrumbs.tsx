import { RoundedCrumbsProps } from "./RoundedCrumbs.types";

import styles from "./RoundedCrumbs.module.css";

function RoundedCrumbs(props: RoundedCrumbsProps) {
  const { theme = "inactive", children } = props;

  return (
    <div className={theme === "inactive" ? styles.inactive : styles.active}>
      <div className="self-center">{children}</div>
    </div>
  );
}

export default RoundedCrumbs;
