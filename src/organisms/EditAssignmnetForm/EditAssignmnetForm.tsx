import { useState, useRef, useEffect } from "react";
import ButtonWithoutFillColor from "@/atoms/ButtonWithoutFillColor";
import ArrowDown from "@/atoms/ArrowDown";
import FieldModule from "@/molecules/FieldModule/FieldModule";
import FileUpload from "@/molecules/UploadFile";
import UploadedFileModule from "@/molecules/UploadedFileModule";
import { useRouter } from "next/router";
import CourseDropDown from "@/components/CourseDropDown";
import { updateAssignment } from "../../services/apiCalls/assignment";
import {
  convertToDisplayFormat,
  formatInputDate,
  formatDateInputLive,
} from "../../helpers/dateUtils";
import { AssignmentFormProps } from "./EditAssignmnetForm.types";
import styles from "./EditAssignmnetForm.module.css";

export default function AssignmentForm({
  initialData,
  onSave,
  onShowLeaveAssignmentModal,
}: AssignmentFormProps): JSX.Element {
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { id } = router.query;
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string>("");
  const [assignmentTitle, setAssignmentTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [deadlineDate, setDeadlineDate] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const toggleDropdown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDropdownVisible((prev) => !prev);
  };
  const closeDropdown = () => setDropdownVisible(false);
  const [errors, setErrors] = useState({
    course: "",
    title: "",
    description: "",
    deadlineDate: "",
  });

  // File Upload State
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Track initial form values for change detection
  const [initialFormValues, setInitialFormValues] = useState({
    course: "",
    title: "",
    description: "",
    deadlineDate: "",
    file: null as File | null,
  });

  // Using the standardized date utility function for converting dates to DD/MM/YYYY format

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        closeDropdown();
      }
    };

    if (dropdownVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownVisible]);

  // Initialize form with initialData
  useEffect(() => {
    if (initialData) {
      const initialValues = {
        course: initialData.course || "",
        title: initialData.title || "",
        description: initialData.description || "",
        deadlineDate: convertToDisplayFormat(initialData.deadline_date) || "",
        file: null as File | null,
      };

      if (initialData.upload_file) {
        const { name, type, size } = initialData.upload_file;
        // Create a File object with the actual size from the API
        // We create a blob of the correct size to match the actual file size
        const actualSize = Number(size) || 0;
        const blob = new Blob([new ArrayBuffer(actualSize)]);
        const demoFile = new File([blob], name, {
          type,
        });
        initialValues.file = demoFile;
      }

      setInitialFormValues(initialValues);
      setSelectedCourse(initialValues.course);
      setAssignmentTitle(initialValues.title);
      setDescription(initialValues.description);
      setDeadlineDate(initialValues.deadlineDate);
      setUploadedFile(initialValues.file);
    }
  }, [initialData]);

  // Check if form has changed
  const hasFormChanged = () => {
    const currentValues = {
      course: selectedCourse,
      title: assignmentTitle,
      description: description,
      deadlineDate: deadlineDate,
      file: uploadedFile,
    };

    return (
      currentValues.course !== initialFormValues.course ||
      currentValues.title !== initialFormValues.title ||
      currentValues.description !== initialFormValues.description ||
      currentValues.deadlineDate !== initialFormValues.deadlineDate ||
      (currentValues.file !== initialFormValues.file &&
        (currentValues.file?.name !== initialFormValues.file?.name ||
          currentValues.file?.size !== initialFormValues.file?.size))
    );
  };

  // Responsive handling
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Form validation
  const validateForm = () => {
    const newErrors = {
      course: !selectedCourse ? "Please select a course" : "",
      title: !assignmentTitle.trim() ? "Assignment title is required" : "",
      description: !description.trim() ? "Description is required" : "",
      deadlineDate: "",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  // Using the standardized date utility function for formatting input dates

  const handleSubmit = async () => {
    if (!validateForm()) return;
    if (!hasFormChanged()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formData = new FormData();
      const token = sessionStorage.getItem("token");
      if (!token) throw new Error("Authentication token not found");

      const assignmentId = initialData?.id || Number(id);
      if (Number.isNaN(assignmentId)) throw new Error("Invalid assignment ID");

      // Prepare consistent request data
      const requestData: Record<string, any> = {
        course_title: selectedCourse,
        title: assignmentTitle.trim(),
        description: description.trim(),
      };

      // Handle deadline date properly
      if (deadlineDate) {
        const formattedDate = formatInputDate(deadlineDate);
        if (formattedDate) {
          requestData.deadline_date = formattedDate;
        }
      } else if (initialData?.deadline_date && !deadlineDate) {
        // Explicitly send null if clearing an existing date
        requestData.deadline_date = null;
      }

      Object.entries(requestData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value.toString());
        }
      });

      if (uploadedFile) {
        formData.append("upload_file", uploadedFile);
      } else if (initialData?.upload_file && !uploadedFile) {
        // Explicitly indicate file removal if needed
        formData.append("upload_file", "");
      }

      await updateAssignment(assignmentId, formData, token);
      onSave?.();
      // Do not redirect here; parent handles modal and redirect
    } catch (error: any) {
      setSubmitError(
        error.message.includes("Validation failed")
          ? "Please check your input and try again"
          : error.message
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCourseSelect = (courseName: string) => {
    setSelectedCourse(courseName);
    closeDropdown();
  };

  // File Upload Handlers
  const handleBrowseClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const renderFileUploadSection = () => {
    if (uploadedFile) {
      return (
        <UploadedFileModule
          uploadedFile={uploadedFile}
          onReupload={handleBrowseClick}
          onRemove={handleRemoveFile}
        />
      );
    }

    return (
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
    );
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
                className={`${styles.style9} ${selectedCourse ? "bg-white" : "bg-[#fafafa]"}`}
                onClick={toggleDropdown}
                onKeyDown={(e) => e.key === "Enter"}
                role="button"
                tabIndex={0}
                data-cy="course-selector"
              >
                <div className={styles.style10}>
                  {selectedCourse || "Select a course"}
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
              {errors.course && (
                <div className="text-red-500 text-sm mt-1">{errors.course}</div>
              )}
              <div>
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
            <b>Edit Assignment</b>
          </div>

          <div className={styles.style14}>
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
                  className={`${styles.style19} ${assignmentTitle ? "bg-white" : "bg-gray-100"}`}
                  value={assignmentTitle}
                  onChange={(e) => {
                    setAssignmentTitle(e.target.value);
                    setErrors((prev) => ({ ...prev, title: "" }));
                  }}
                />
                {errors.title && (
                  <div className="text-red-500 text-sm mt-1">
                    {errors.title}
                  </div>
                )}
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
                  className={`${styles.style22} ${deadlineDate ? "bg-white" : "bg-gray-100"}`}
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
                className={`${styles.style25} ${description ? "bg-white" : "bg-gray-100"}`}
                rows={5}
                maxLength={5000}
                value={description}
                onChange={(e) => {
                  setDescription(e.target.value);
                  setErrors((prev) => ({ ...prev, description: "" }));
                }}
              />
              <div className={styles.style27}>{description.length}/5000</div>
              {errors.description && (
                <div className="text-red-500 text-sm mt-1">
                  {errors.description}
                </div>
              )}
            </div>

            <input
              type="file"
              data-cy="file-upload"
              accept=".jpg,.png,.pdf,.docx,.webp"
              className={styles.style28}
              onChange={handleFileChange}
              ref={fileInputRef}
              style={{ display: "none" }}
            />

            {renderFileUploadSection()}
          </div>
        </div>
      </div>

      {submitError && (
        <div className="text-red-500 text-sm mt-4 px-4">
          Error: {submitError}
        </div>
      )}

      <div className={styles.style49}>
        <div className={styles.style50}>
          <div className={styles.style51}>
            <ButtonWithoutFillColor
              dataCy="cancel-button"
              label="Cancel"
              className={styles.style52}
              onClick={() => router.back()}
            />
          </div>
        </div>

        <div
          className={`w-full sm:w-auto flex flex-col sm:flex-row items-start justify-start gap-4 sm:gap-[201px] text-[#4856dd] ${
            !hasFormChanged() ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          <div className={styles.style53}>
            <ButtonWithoutFillColor
              label={isSubmitting ? "Saving..." : "Save Changes"}
              className={styles.style55}
              onClick={
                !isSubmitting && hasFormChanged() ? handleSubmit : undefined
              }
              disabled={!hasFormChanged() || isSubmitting}
              dataCy="save-button"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
