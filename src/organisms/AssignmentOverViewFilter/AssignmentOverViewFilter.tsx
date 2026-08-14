import AssignmentPageTitle from "@/atoms/AssignmentPageTitle";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import AssignmentFilter from "@/components/AssignmentFilter";
import Image from "next/image";
import { TO_CREATE_ASSIGNMENT_URL } from "@/constants/trainerRoutes";
import { Props } from "./AssignmentOverViewFilter.types";
import styles from "./AssignmentOverViewFilter.module.css";

export default function AssignmentOverViewFilter({
  activeFilter,
  setActiveFilter,
}: Props): JSX.Element {
  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <AssignmentPageTitle
          title="Assignment Overview"
          className={styles.style3}
        />
      </div>

      {/* Mobile-only button under title */}
      <div className="block sm:hidden w-full">
        <ButtonWithoutFillColor
          className={styles.style6}
          imageSrc="/icons/plus.svg"
          imageAlt="Plus Icon"
          label="Create Assignment"
          href={TO_CREATE_ASSIGNMENT_URL}
        />
      </div>

      <div className={styles.style4}>
        <div className="flex items-center gap-4">
          {/* Desktop-only filter */}
          <div className="hidden sm:block">
            <AssignmentFilter
              options={["Week", "Month", "Year"]}
              activeOption={activeFilter}
              onOptionChange={setActiveFilter}
            />
          </div>

          {/* This image will NOT show on mobile */}
          <div className={styles.style5}>
            <Image
              width={1}
              height={30}
              alt="Vertical divider"
              src="/icons/Vector-1.svg"
            />
          </div>
        </div>

        {/* Desktop-only button */}
        <div className="hidden sm:block">
          <ButtonWithoutFillColor
            className={styles.style6}
            label="Create Assignment"
            href={TO_CREATE_ASSIGNMENT_URL}
          />
        </div>
      </div>
    </div>
  );
}
