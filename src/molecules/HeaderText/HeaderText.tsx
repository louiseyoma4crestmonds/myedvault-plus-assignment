import HeaderTitle from "@/atoms/HeaderTitle";
import HeaderDescription from "@/atoms/HeaderDescription";
import { HeaderTextProps } from "./HeaderText.types";
import styles from "./HeaderText.module.css";

export default function HeaderText({
  title,
  description,
}: HeaderTextProps): JSX.Element {
  return (
    <div className={styles.container}>
      <HeaderTitle title={title} />
      <HeaderDescription description={description} />
    </div>
  );
}
