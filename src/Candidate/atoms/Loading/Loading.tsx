import Image from "next/image";

import styles from "./Loading.module.css";
import { LoadingProps } from "./Loading.types";
import Backdrop from "../../molecules/Backdrop";

function Loading(props: LoadingProps): JSX.Element {
  const { loadingState } = props;

  return (
    <Backdrop>
      <div className={styles.loadingFrame}>
        <Image
          src="/images/loading4.gif"
          width={100}
          height={100}
          alt="loading"
        />
        <div className={styles.loadingState}>{loadingState}....</div>
      </div>
    </Backdrop>
  );
}
export default Loading;
