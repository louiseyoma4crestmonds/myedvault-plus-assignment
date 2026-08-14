import classNames from "classnames";
import styles from "./TrainerView.module.css";
import { TrainerViewProps } from "./TrainerView.types";

export default function TrainerView({
  label,
  align = "left",
  hoverable = true,
  onClick,
  className,
  href,
  dataCy,
}: TrainerViewProps): JSX.Element {
  const getAlignmentClasses = () => {
    switch (align) {
      case "center":
        return "justify-center";
      case "right":
        return "justify-end";
      default:
        return "justify-start";
    }
  };

  const handleClick = (
    e: React.MouseEvent<HTMLDivElement | HTMLButtonElement>
  ) => {
    if (hoverable && onClick) {
      onClick(e as React.MouseEvent<HTMLDivElement>);
    }
  };

  if (onClick) {
    return (
      <button
        type="button"
        className={classNames(styles.style1, className)}
        onClick={handleClick}
        data-cy={dataCy}
      >
        <div className={`${styles.style2} ${getAlignmentClasses()}`}>
          <div className={classNames(styles.labels)}>{label}</div>
        </div>
        <div className={styles.style3} />
      </button>
    );
  }

  return (
    <div className={classNames(styles.style1, className)} data-cy={dataCy}>
      <div className={`${styles.style2} ${getAlignmentClasses()}`}>
        <a href={href} className={classNames(styles.label)}>
          {label}
        </a>
      </div>
      <div className={styles.style3} />
    </div>
  );
}
