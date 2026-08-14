import styles from "./OverviewPage.module.css";

type OverviewPageProp = {
  courseDescription: any;
};

function OverviewPage(props: OverviewPageProp): JSX.Element {
  const { courseDescription } = props;

  return (
    <div className={styles.frame}>
      {<div dangerouslySetInnerHTML={{ __html: courseDescription }} />}
    </div>
  );
}

export default OverviewPage;
