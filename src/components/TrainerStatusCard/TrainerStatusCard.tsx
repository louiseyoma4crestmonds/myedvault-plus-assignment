import TrainerStateCardTitle from "@/atoms/TrainerStateCardTitle";
import TrainerStateCardValue from "@/atoms/TrainerStateCardValue/TrainerStateCardValue";
import TrainerStateCardChangeValue from "@/atoms/TrainerStateCardChangeValue/TrainerStateCardChangeValue";
import AssignmentFilter from "@/components/AssignmentFilter"; // ✅ Import it here
import { Props } from "./TrainerStatusCard.types";
import styles from "./TrainerStatusCard.module.css";

export default function TrainerStatusCard({
  stats,
  activeFilter,
  setActiveFilter,
}: Props): JSX.Element {
  return (
    <div className={styles.style1}>
      {/* Show AssignmentFilter only on mobile */}
      <div className="block sm:hidden w-full mb-4">
        <AssignmentFilter
          options={["Week", "Month", "Year"]}
          activeOption={activeFilter}
          onOptionChange={setActiveFilter}
        />
      </div>

      <div className={styles.style2}>
        <div className={styles.style3}>
          <div className={styles.style4}>
            <div className={styles.style5}>
              {stats.map((stat) => (
                <div key={stat.label} className={styles.style6}>
                  <div className={styles.style7}>
                    <div className={styles.style8}>
                      <div className={styles.style9}>
                        <TrainerStateCardTitle label={stat.label} />
                        <TrainerStateCardValue value={stat.value} />
                      </div>
                      <div
                        className={styles.style10}
                        style={{ color: stat.textColor }}
                      >
                        <div
                          className={styles.style11}
                          style={{ backgroundColor: stat.bgColor }}
                        >
                          <TrainerStateCardChangeValue change={stat.change} />
                        </div>
                        <TrainerStateCardChangeValue
                          change={stat.description}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
