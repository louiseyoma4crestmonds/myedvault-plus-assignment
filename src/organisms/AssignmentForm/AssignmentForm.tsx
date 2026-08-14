import { useEffect, useRef, useState } from "react";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import ArrowDown from "@/atoms/ArrowDown";
import FieldModule from "@/molecules/FieldModule/FieldModule";
import FileUpload from "@/molecules/UploadFile";
import UploadedFileModule from "@/molecules/UploadedFileModule";
import CourseDropDown from "@/components/CourseDropDown";
import {
  formatToDisplayDate,
  formatDateInputLive,
} from "../../helpers/dateUtils";
import styles from "./AssignmentForm.module.css";
import { AssignmentFormProps } from "./AssignmentForm.types";
import {
  getTrainerCourseAssignmentStatus,
  createAssignment,
} from "../../services/apiCalls/assignment";

export default function AssignmentForm({
  onSave,
  onSaveAndAddAnother,
  onShowLeaveAssignmentModal,
}: AssignmentFormProps): JSX.Element {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [assignmentTitle, setAssignmentTitle] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [description, setDescription] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [deadlineDate, setDeadlineDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isFormValid =
    selectedCourse &&
    assignmentTitle.trim() !== "" &&
    description.trim() !== "";

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDropdownVisible((prev) => !prev);
  };

  const closeDropdown = () => {
    setDropdownVisible(false);
  };

  const handleBrowseClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleCourseSelect = (courseName: string) => {
    setSelectedCourse(courseName);
    closeDropdown();
  };

  const handleSaveAssignment = async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("course", selectedCourse as string);
    formData.append("title", assignmentTitle);
    formData.append("description", description);
    formData.append("status", "Active");
    if (deadlineDate)
      formData.append("deadline_date", formatToDisplayDate(deadlineDate));
    if (uploadedFile) formData.append("upload_file", uploadedFile);

    try {
      const token = sessionStorage.getItem("token");
      if (!token) return;
      await createAssignment(formData, token);
      onSave();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveAndAddAnother = async () => {
    if (!isFormValid) return;
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("course", selectedCourse as string);
    formData.append("title", assignmentTitle);
    formData.append("description", description);
    formData.append("status", "Active");
    if (deadlineDate)
      formData.append("deadline_date", formatToDisplayDate(deadlineDate));
    if (uploadedFile) formData.append("upload_file", uploadedFile);

    try {
      const token = sessionStorage.getItem("token");
      if (!token) return;
      await createAssignment(formData, token);
      onSaveAndAddAnother();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = async () => {
    try {
      const token = sessionStorage.getItem("token") || "";
      if (!token) throw new Error("Missing authentication token");

      const { has_assignments: hasAssignments } =
        await getTrainerCourseAssignmentStatus(token);

      const destination = hasAssignments
        ? "/assignment/trainer/assignment-overview"
        : "/assignment/trainer/no-assignment";

      window.location.href = destination;
    } catch (error) {
      window.location.href = "/assignment/trainer/no-assignment";
    }
  };

  return (
    <div className={styles.style1}>
      <div className={styles.style2}>
        <div className={styles.style3}>
          <b>Attach Course</b>
        </div>

        <div className={styles.style4}>
          <div className={styles.style5}>
            <div className={styles.style6}>
              <span>Select Course</span>
              <span className={styles.style7}>*</span>
            </div>

            <div className={styles.style8} ref={dropdownRef}>
              <div
                className={`${styles.style9} ${
                  selectedCourse ? "bg-white" : "bg-[#fafafa]"
                }`}
                onClick={toggleDropdown}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") &&
                  toggleDropdown(e as any)
                }
                role="button"
                tabIndex={0}
                data-cy="course-selector"
              >
                <div className={styles.style10}>
                  {selectedCourse ?? "------"}
                </div>
                <ArrowDown />
              </div>

              {dropdownVisible && (
                <CourseDropDown
                  onSelectCourse={handleCourseSelect}
                  isMobile={isMobile}
                  onCloseMobile={isMobile ? closeDropdown : undefined}
                  selectedCourse={selectedCourse}
                  style={
                    isMobile
                      ? {
                          position: "fixed",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          zIndex: 1000,
                          maxWidth: "100vw",
                          overflowX: "auto",
                        }
                      : {
                          position: "absolute",
                          top: "calc(100% + 0px)",
                          left: 0,
                          zIndex: 1000,
                          maxWidth: "100vw",
                          overflowX: "auto",
                        }
                  }
                />
              )}
              <div data-cy="create-new-course">
                <ButtonWithoutFillColor
                  imageSrc="/icons/blueplus.svg"
                  imageAlt="Plus Icon"
                  label="Create New Course"
                  className={styles.style101}
                  onClick={(e) => {
                    e.preventDefault();
                    onShowLeaveAssignmentModal();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.style11}>
        <div className={styles.style12}>
          <div className={styles.style13}>
            <b>Add Assignment Content</b>
          </div>

          <div className={styles.style14}>
            {/* reason: ESLint jsx-a11y/label-has-associated-control rule limitation:
                This rule doesn’t recognize that FieldModule renders an actual input or 
                textarea. It only checks whether a native form element like <input>, 
                <select>, or <textarea> is present inside the same component
                 tree as the <label>. */}
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <div className={styles.style15}>
              <div className={styles.style16}>
                {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                <label htmlFor="assignment-title" className={styles.style17}>
                  <span>Assignment Title</span>
                  <span className={styles.style18}>*</span>
                </label>

                <FieldModule
                  id="assignment-title"
                  dataCy="assignment-title"
                  type="text"
                  placeholder="Enter assignment title"
                  className={`${styles.style19} ${
                    assignmentTitle ? "bg-white" : "bg-[#F5F5F5]"
                  }`}
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                />
              </div>
              <div className={styles.style20}>
                {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
                <label htmlFor="deadline" className={styles.style21}>
                  Submission Deadline (Optional)
                </label>
                <FieldModule
                  id="deadline"
                  dataCy="deadline"
                  type="text"
                  placeholder="DD/MM/YYYY"
                  className={`${styles.style22} ${
                    deadlineDate ? "bg-white" : "bg-[#F5F5F5]"
                  }`}
                  value={deadlineDate}
                  onChange={(e) =>
                    setDeadlineDate(formatDateInputLive(e.target.value))
                  }
                />
              </div>
            </div>
            <div className={styles.style23}>
              {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
              <label htmlFor="description" className={styles.style24}>
                <span>Description</span>
                <span className={styles.style26}>*</span>
              </label>
              <FieldModule
                id="description"
                dataCy="description"
                isTextarea
                placeholder="Enter description..."
                className={`${styles.style25} ${
                  description ? "bg-white" : "bg-[#F5F5F5]"
                }`}
                rows={5}
                maxLength={5000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <div className={styles.style27}>{description.length}/5000</div>
            </div>

            <input
              data-cy="file-upload"
              ref={fileInputRef}
              type="file"
              accept=".jpg,.png,.pdf,.docx,.webp"
              className={styles.style28}
              onChange={handleFileChange}
            />

            {!uploadedFile && (
              <FileUpload
                title="Upload File (Optional)"
                uploadIconSrc="/icons/uploadicon.svg"
                uploadIconAlt="upload"
                instruction="Click to upload file or drag and drop"
                supportedFormats="(JPG, PNG, PDF, DOCX, WEBP)"
                maxFileSize="Max. File Size: 2GB"
                browseButtonLabel="Browse File"
                onBrowseClick={handleBrowseClick}
              />
            )}

            {uploadedFile && (
              <UploadedFileModule
                uploadedFile={uploadedFile}
                onReupload={() => {
                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                    fileInputRef.current.click();
                  }
                }}
                onRemove={() => {
                  setUploadedFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
              />
            )}
          </div>
        </div>
      </div>

      <div className={styles.style49}>
        <div className={styles.style50}>
          <div className={styles.style51} data-cy="cancel-button">
            <ButtonWithoutFillColor
              label="Cancel"
              className={styles.style52}
              onClick={handleCancel}
            />
          </div>
        </div>

        <div
          className={`w-full sm:w-auto flex flex-col sm:flex-row items-start justify-start gap-4 sm:gap-[201px] text-[#4856dd] transition-opacity ${
            isFormValid ? "opacity-100" : "opacity-50 pointer-events-none"
          }`}
        >
          <div className={styles.style53}>
            <div
              className={`${styles.style54} flex justify-center items-center`}
              data-cy="save-add-another-button"
            >
              <ButtonWithoutFillColor
                label="Save and Add Another Assignment"
                onClick={async (e) => {
                  e.preventDefault();
                  if (!isFormValid || isSubmitting) return;
                  await handleSaveAndAddAnother();
                }}
              />
            </div>

            <div
              className={styles.style55}
              onClick={
                isFormValid && !isSubmitting ? handleSaveAssignment : undefined
              }
              onKeyDown={(e) => {
                if (
                  (e.key === "Enter" || e.key === " ") &&
                  isFormValid &&
                  !isSubmitting
                ) {
                  handleSaveAssignment();
                }
              }}
              role="button"
              tabIndex={0}
              data-cy="save-button"
            >
              {isSubmitting ? "Saving..." : "Save"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
