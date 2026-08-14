import Image from "next/image";
import { BreadcrumbItem, BreadcrumbProps } from "./BreadCrum.types";
import styles from "./BreadCrum.module.css";

export default function BreadCrum({ items }: BreadcrumbProps): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        {items.map((item: BreadcrumbItem, index: number) => (
          <div className={styles.style3} key={item.href ?? item.label}>
            <div className={styles.style4}>
              {item.href ? (
                <a
                  href={item.href}
                  className={styles.style5}
                  onClick={(e) => {
                    if (item.onClick) {
                      e.preventDefault();
                      item.onClick();
                    }
                  }}
                >
                  {item.label}
                </a>
              ) : (
                <div className={styles.style6}>{item.label}</div>
              )}
            </div>
            {index < items.length - 1 && (
              <Image
                width={20}
                height={20}
                alt=""
                src="/icons/chevron-right.svg"
                className={styles.style7}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
