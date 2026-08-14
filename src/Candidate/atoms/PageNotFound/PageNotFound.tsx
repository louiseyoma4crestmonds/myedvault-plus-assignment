import Image from "next/image";
import styles from "./PageNotFound.module.css";

type PageNotFoundProps = {
  title: string;
  image: any;
};

function PageNotFound(props: PageNotFoundProps) {
  const { title, image } = props;
  return (
    <div className="mt-[20px] ">
      <div className={styles.PageNotFoundImg}>
        <Image src={image} alt="page not found" width={200} height={200} />
      </div>
      <div className={styles.PageNotFoundText} id="pageNotFound">
        {title}
      </div>
    </div>
  );
}

export default PageNotFound;
