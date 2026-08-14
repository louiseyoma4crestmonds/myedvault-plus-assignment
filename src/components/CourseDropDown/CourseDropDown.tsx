import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { getCoursesByTenantId } from "src/services/apiCalls/assignment";
import StrokeLine from "@/atoms/StrokeLine/StrokeLine";
import { truncate } from "@/helpers/truncate";
import { CourseDropDownProps, Course } from "./CourseDropDown.types";
import styles from "./CourseDropDown.module.css";

export default function CourseDropDown({
  style,
  onSelectCourse,
  selectedCourse,
  isMobile = false,
  onCloseMobile,
}: Omit<CourseDropDownProps, "onClose"> & {
  onCloseMobile?: () => void;
}): JSX.Element {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredCourseId, setHoveredCourseId] = useState<number | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      const token = sessionStorage.getItem("token") || "";
      const tenantId = sessionStorage.getItem("tenant_id") || "";

      if (!tenantId) return;

      const courseList = await getCoursesByTenantId(tenantId, token);
      setCourses(courseList);
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Overlay visible only on mobile */}
      {isMobile && (
        <div
          role="button"
          tabIndex={0}
          onClick={onCloseMobile}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onCloseMobile?.();
          }}
          className={styles.style1}
          aria-label="Close dropdown overlay"
        />
      )}

      {/* Dropdown container */}
      <div
        ref={dropdownRef}
        style={style}
        className={`${styles.style2} ${
          isMobile ? styles.style3 : styles.style4
        }`}
      >
        {/* Search + Close button wrapper */}
        <div className={styles.style5}>
          {/* Search Field */}
          <div className={styles.style6}>
            <Image
              src="/icons/grey-search.svg"
              alt=""
              width={16}
              height={16}
              className="shrink-0"
            />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.style7}
            />
          </div>

          {/* Mobile Close Button */}
          {isMobile && onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className={styles.style8}
              aria-label="Close"
            >
              <Image
                src="/icons/close.svg"
                alt="Close"
                width={15}
                height={15}
              />
            </button>
          )}
        </div>

        {/* Dropdown List */}
        <div className={styles.style9}>
          <div className="w-full max-h-[300px] md:max-h-[140px] overflow-y-auto flex flex-col gap-2 pr-1 custom-scrollbar">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                data-cy="course-option"
                role="option"
                tabIndex={0}
                onClick={() => onSelectCourse(course.title)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    onSelectCourse(course.title);
                  }
                }}
                onMouseEnter={() => setHoveredCourseId(course.id)}
                onMouseLeave={() => setHoveredCourseId(null)}
                className={`${styles.style11} ${
                  selectedCourse === course.title ? styles.selectedCourse : ""
                }`}
                aria-selected={selectedCourse === course.title}
              >
                <div className={styles.style12}>
                  <Image
                    src={
                      selectedCourse === course.title ||
                      hoveredCourseId === course.id
                        ? "/icons/Radiobutton.svg"
                        : "/icons/noselectedradiobutton.svg"
                    }
                    alt={
                      selectedCourse === course.title ||
                      hoveredCourseId === course.id
                        ? "Selected"
                        : "Not selected"
                    }
                    width={16}
                    height={16}
                  />
                  <div className={styles.style13}>
                    {isMobile
                      ? truncate(course.title, 20)
                      : truncate(course.title, 70)}
                  </div>
                </div>
                <div className={styles.style14}>
                  <div className={styles.style15}>
                    <div className={styles.style16}>
                      {course.module_count} Modules
                    </div>
                  </div>
                  <StrokeLine />
                  <div className={styles.style15}>
                    <div className={styles.style16}>
                      {course.task_count} Quizzes
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
