import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import GoToCourseIcon from "@/atoms/GoToCourseIcon";
import { NoCourseProps } from "./NoCourse.types";
import styles from "./NoCourse.module.css";

export default function NoCourse({
  title,
  description,
  buttonLabel,
  onButtonClick,
  href,
  image,
  button,
}: NoCourseProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        {image && <div className={styles.style3}>{image}</div>}

        <div className={styles.style4}>
          <div className={styles.style5}>
            <b className={styles.style6}>{title}</b>
            <div className={styles.style7}>{description}</div>
          </div>

          {/* Custom button takes precedence */}
          {button ? (
            <div>{button}</div>
          ) : (
            <div
              className={styles.style8}
              onClick={onButtonClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  onButtonClick?.();
                }
              }}
              role="button"
              tabIndex={0}
              data-cy="go-to-course"
            >
              <ButtonWithoutFillColor
                href={href}
                imageAlt={buttonLabel || ""}
                label={buttonLabel || ""}
              />
              <GoToCourseIcon />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
