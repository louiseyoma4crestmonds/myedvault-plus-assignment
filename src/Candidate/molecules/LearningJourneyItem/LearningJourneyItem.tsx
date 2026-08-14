import { useEffect, useState } from "react";
import Item from "src/Candidate/atoms/Item";
import { getLearningObjectiveQuizInfo } from "src/services/apiCalls/learningJourneyApi";
import { LearningJourneyItemProps } from "./LearningJourney.types";
import styles from "./LearningJourneyItem.module.css";

function LearningJourneyItem(props: LearningJourneyItemProps) {
  const {
    itemNumber,
    title,
    href,
    children,
    gotoLearningPage,
    status,
    userGroup,
    token,
    score,
    star,
    id,
    learningObjectId,
    journey,
    objectiveIndex,
  } = props;

  const [crestCoin, setCrestCoin] = useState<string>("");
  const [gottenCoinReward, setGottenCoinReward] = useState<boolean>(false);

  useEffect(() => {
    if (learningObjectId !== undefined && gottenCoinReward) {
      getLearningObjectiveQuizInfo(learningObjectId, "regular", token).then(
        (res: any) => {
          if (res.data.code === 200) {
            setCrestCoin(res.data.data[0].coin_reward);
          }
          setGottenCoinReward(true);
        }
      );
    }
  });

  return (
    <Item
      href={href}
      title={title}
      gotoLearningPage={gotoLearningPage}
      status={status}
      crestCoin={crestCoin}
      userGroup={userGroup}
      score={score}
      star={star}
      id={id}
      learningObjectId={learningObjectId}
      journey={journey}
      objectiveIndex={objectiveIndex}
    >
      <div className={styles.learningJourneyItemContainer}>
        <div className={styles.learningJourneyItemContent}>
          <span className={styles.itemNumber}>{itemNumber}</span>
          <p className={styles.itemTitle}>{title}</p>
        </div>
        {children}
      </div>
    </Item>
  );
}

export default LearningJourneyItem;
