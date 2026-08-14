import Button from "../Buttons";
import PopBackdrop from "../PopBackdrop";
import styles from "./SubscriptionReciept.module.css";
import { RecieptProps } from "./SubscriptionReciept.types";

function SubscriptionReciept(props: RecieptProps): JSX.Element {
  const {
    userName,
    date,
    amount,
    card,
    subscriptionCode,
    subscriptionTime,
    onclick,
  } = props;

  return (
    <PopBackdrop>
      <div className={styles.recieptFrame}>
        <div className={styles.userName}>Hi, {userName}</div>
        <div className={styles.text1}>
          {" "}
          Your Time on the Crestlearn application has been extended by{" "}
          {subscriptionTime} Days
        </div>
        <div className={styles.text1}>
          Please see details of your payment below:
        </div>
        <div className={styles.heading}>Date received</div>
        <div className={styles.text1}>{date}</div>
        <div className={styles.heading}> Invoice amount</div>
        <div className={styles.text1}>{amount}</div>
        <div className={styles.heading}>Payment Method</div>
        <div className={styles.text1}>Card ending with {card}</div>
        <div className={styles.heading}>Your Subscription</div>
        <div className={styles.text1}>{subscriptionCode}</div>

        <div className={styles.buttonArea}>
          <Button variant="primary" width="full" onClick={onclick}>
            Continue
          </Button>
        </div>
      </div>
    </PopBackdrop>
  );
}
export default SubscriptionReciept;
