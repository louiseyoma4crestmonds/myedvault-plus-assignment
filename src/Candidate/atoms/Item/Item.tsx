import Link from "next/link";

import { ItemProps } from "./Item.types";

import styles from "./Item.module.css";

function Item(props: ItemProps): JSX.Element {
  const { children, href = null, gotoLearningPage, status, journey } = props;

  const handleClick = () => {
    if (status === "COMPLETED" || status === "NOT STARTED") {
      console.log(status);
    } else {
      gotoLearningPage(journey);
    }
  };
  if (href) {
    return (
      <Link href={href}>
        <a className={styles.itemWrapper}>{children}</a>
      </Link>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      className={styles.itemWrapper}
      onKeyDown={handleClick}
      onClick={handleClick}
    >
      {children}
    </div>
  );
}

Item.defaultProps = {
  href: "",
};

export default Item;
