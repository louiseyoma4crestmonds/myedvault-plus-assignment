import Image from "next/image";
import RightBlackIcon from "@/atoms/RightBlackIcon";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import ComponentTitle from "@/atoms/ComponentTitle";
import styles from "./LearnerOverViewCard.module.css";
import { LearnersAssignmentOverViewCardProps } from "./LearnerOverViewCard.types";

const formatPercentage = (percentage: string) => {
  const num = parseFloat(percentage);
  const isPositive = num >= 0;
  const icon = isPositive ? "/icons/arrow-up.svg" : "/icons/arrowD.svg";
  const formattedPercentage = isPositive ? `+${percentage}` : percentage;

  return { icon, formattedPercentage };
};

export default function LearnerOverViewCard({
  cards,
  onViewAllAssignments,
  "data-cy": dataCy,
}: LearnersAssignmentOverViewCardProps): JSX.Element {
  return (
    <div className={styles.container} data-cy={dataCy}>
      <div className={styles.cardsWrapper}>
        <div className={styles.headerRow}>
          <ComponentTitle title="My Assignments Overview" />
          {/* Desktop only button */}
          <ButtonWithoutFillColor
            dataCy="view-all-assignment"
            className={styles.desktopButton}
            imageSrc="/icons/rightArrow.svg"
            imageAlt="Right Arrow"
            label="View All Assignments"
            iconPosition="right"
            onClick={onViewAllAssignments}
            href="/assignment/learner/assignments"
          />
        </div>
        {/* Responsive Card Layout: mobile only */}
        <div className={styles.mobileCardsContainer}>
          {/* First card: full width */}
          {cards[0] && (
            <div className={styles.mobileCardWrapper}>
              <div className={styles.mobileCard}>
                <div className={styles.cardInnerRow}>
                  <div className={styles.cardContent}>
                    <div className={styles.cardTitleRow}>
                      <div className={styles.cardTitle}>{cards[0].title}</div>
                    </div>
                    <div className={styles.cardStatsRow}>
                      <div className={styles.cardValue}>{cards[0].value}</div>
                      <div className={styles.cardPercentageRow}>
                        <div
                          className={`${parseFloat(cards[0].percentage) < 0 ? styles.percentageBadgeNegative : styles.percentageBadgePositive} ${cards[0].percentageColor ?? ""}`}
                        >
                          <Image
                            src={formatPercentage(cards[0].percentage).icon}
                            alt="Percentage indicator"
                            width={16}
                            height={16}
                          />
                          <div
                            className={`${styles.percentageText} ${cards[0].percentageColor ?? styles.percentageTextDefault}`}
                          >
                            {
                              formatPercentage(cards[0].percentage)
                                .formattedPercentage
                            }
                          </div>
                        </div>
                        <div className={styles.percentageSubtitleText}>
                          {cards[0].subtitle}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <RightBlackIcon />
              </div>
            </div>
          )}
          {/* Remaining cards: 2 per row */}
          <div className={styles.mobileGridContainer}>
            {cards.slice(1).map((card) => (
              <div key={card.title} className={styles.mobileGridCard}>
                <div className={styles.cardInnerRow}>
                  <div className={styles.cardContent}>
                    <div className={styles.cardTitleRow}>
                      <div className={styles.cardTitle}>{card.title}</div>
                    </div>
                    <div className={styles.cardStatsRow}>
                      <div className={styles.cardValue}>{card.value}</div>
                      <div className={styles.cardPercentageRow}>
                        <div
                          className={`${parseFloat(card.percentage) < 0 ? styles.percentageBadgeNegative : styles.percentageBadgePositive} ${card.percentageColor ?? ""}`}
                        >
                          <Image
                            src={formatPercentage(card.percentage).icon}
                            alt="Percentage indicator"
                            width={16}
                            height={16}
                          />
                          <div
                            className={`${styles.percentageText} ${card.percentageColor ?? styles.percentageTextDefault}`}
                          >
                            {
                              formatPercentage(card.percentage)
                                .formattedPercentage
                            }
                          </div>
                        </div>
                        <div className={styles.percentageSubtitleText}>
                          {card.subtitle}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <RightBlackIcon />
              </div>
            ))}
          </div>
          {/* Mobile only button below cards */}
          <div className={styles.mobileViewAllWrapper}>
            <ButtonWithoutFillColor
              dataCy="all-assignment"
              className={styles.mobileViewAllButton}
              imageSrc="/icons/rightArrow.svg"
              imageAlt="Right Arrow"
              label="View All Assignments"
              iconPosition="right"
              onClick={onViewAllAssignments}
              href="/assignment/learner/assignments"
            />
          </div>
        </div>
        {/* Desktop: keep original layout */}
        <div className={styles.desktopCardsContainer}>
          <div className={styles.desktopCardsRow}>
            <div className={styles.desktopCardsGrid}>
              {cards.map((card) => (
                <div key={card.title} className={styles.desktopCard}>
                  <div className={styles.desktopCardInner}>
                    <div className={styles.desktopCardContent}>
                      <div className={styles.cardTitleRow}>
                        <div className={styles.cardTitle}>{card.title}</div>
                      </div>
                      <div className={styles.cardStatsRow}>
                        <div className={styles.cardValue}>{card.value}</div>
                        <div className={styles.desktopPercentageRow}>
                          <div
                            className={`${parseFloat(card.percentage) < 0 ? styles.percentageBadgeNegative : styles.percentageBadgePositive} ${card.percentageColor ?? ""}`}
                          >
                            <Image
                              src={formatPercentage(card.percentage).icon}
                              alt="Percentage indicator"
                              width={16}
                              height={16}
                            />
                            <div
                              className={`${styles.percentageText} ${card.percentageColor ?? styles.percentageTextDefault}`}
                            >
                              {
                                formatPercentage(card.percentage)
                                  .formattedPercentage
                              }
                            </div>
                          </div>
                          <div className={styles.percentageSubtitleText}>
                            {card.subtitle}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <RightBlackIcon />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
