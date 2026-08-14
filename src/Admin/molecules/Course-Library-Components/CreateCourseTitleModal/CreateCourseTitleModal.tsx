"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Router from "next/router";
import Cropper from "react-easy-crop";
import "react-quill/dist/quill.snow.css";
import CloseButton from "@/admin/atoms/CloseButton";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Button from "@/admin/atoms/Button";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import { UserInterfaceCourseLibrary } from "@/admin/Contexts/context";
import CourseManagementFileUploader from "@/admin/organisms/CourseManagementFileUploader/CourseManagementFileUploader";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import Backdrop from "src/Candidate/molecules/Backdrop";
import SelectBoxWithCheckBox from "@/admin/atoms/SelectBoxWithCheckBox";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import AlertModal from "@/sharedComponents/molecules/AlertModal";
import {
  createNewCourseForCourseLibrary,
  updateCourseDetail,
} from "src/pages/api/course-manager";
import { getAllUserGroup } from "src/pages/api/user";
import CreateUserGroupModal from "../../CourseManagerComponents/CreateUserGroupModal";

import styles from "./CreateCourseTitleModal.module.css";

type Variant = "Course-Manager" | "Course-Library";
type CropArea = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type CreateCourseTitleModalProp = {
  ReactQuill: any;
  isMobile: boolean;
  userDetail: UserInterfaceCourseLibrary;
  availableCourse: any;
  selectedCourse: any;
  availableGroups: any;
  setAvailableGroups: (arg: any) => void;
  mode: string;
  page: string;
  targetApp: Variant;
};

function CreateCourseTitleModal(
  props: CreateCourseTitleModalProp
): JSX.Element {
  const {
    ReactQuill,
    isMobile,
    userDetail,
    availableCourse,
    selectedCourse,
    availableGroups,
    mode,
    page,
    targetApp,
    setAvailableGroups,
  } = props;

  console.log(">>>>>>>>>>>", page);

  const [image, setImage] = useState<any>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<CropArea | null>(
    null
  );
  //  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [displayViewImageModal, setDisplayViewImageModal] = useState(false);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imageLoaded, setImageLoaded] = useState(false);
  // const [imageReady, setImageReady] = useState(false)

  // eslint-disable-next-line
  const onCropComplete = useCallback((_: any, croppedAreaPixelsMain: any) => {
    setCroppedAreaPixels(croppedAreaPixelsMain);
  }, []);

  const [displayAlert, setDisplayAlert] = useState(false);

  // const [uploadedFile, setUploadedFile] = useState<File>();
  const [uploadedFile, setUploadedFile] = useState<any>();
  const [processSuccessful, setProcessSuccessful] = useState(false);

  const [disableValue, setDisableValue] = useState(true);
  const [content, setContent] = useState(
    mode === "Edit" ? selectedCourse.description : ""
  );

  const initialContent = mode === "Edit" ? selectedCourse.description : "";
  const initialTitle = mode === "Edit" ? selectedCourse.title : "";
  const [courseTitle, setCourseTitle] = useState(
    mode === "Edit" ? selectedCourse.title : ""
  );

  const [courseTitleIsEmpty, setCourseTitleIsEmpty] = useState(false);

  const [userGroupIsEmpty, setUserGroupIsEmpty] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [erroMessage, setErroMesage] = useState("");
  const [saveNaddAnother, setSaveAndAddAnother] = useState(false);
  const [displayGroupModal, setDisplayGroupModal] = useState(false);

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [optionLength, setOptionLength] = useState(0);

  const checkTitle = () => {
    const titleSearchedValue =
      availableCourse.filter(
        (course: { title: any }) => course.title === courseTitle
      ).length > 0;
    return titleSearchedValue;
  };

  const saveAndAddTask = (addTask: boolean) => {
    if (checkTitle() && mode !== "Edit") {
      setErroMesage("This Course title exist");
    } else if (selectedOptions.length < 1) {
      setCourseTitleIsEmpty(false);
      setErroMesage("");
      setUserGroupIsEmpty(true);
    } else {
      setUserGroupIsEmpty(false);
      setCourseTitleIsEmpty(false);
      setErroMesage("");

      setShowLoading(true);
      if (mode === "Edit") {
        const optionsArray = selectedOptions
          .toString()
          .replaceAll(",", "?")
          .replaceAll('"', "");

        updateCourseDetail(
          selectedCourse.id,
          courseTitle,
          content,
          userDetail.userToken,
          optionsArray
        ).then((updateResponse) => {
          setShowLoading(false);
          setProcessSuccessful(true);

          if (updateResponse.data.message === "Course Updated Successfully") {
            localStorage.setItem("courseTitle", courseTitle);

            if (addTask) {
              localStorage.setItem("courselibrary-status", "new-course");
              localStorage.setItem(
                "courselibrary-course_id",
                selectedCourse.id
              );
              localStorage.setItem("course-group", selectedCourse.group);
              localStorage.setItem(
                "course-duration",
                selectedCourse.course_duration
              );
              localStorage.removeItem("module-title");
              localStorage.removeItem("module-duration");
              localStorage.removeItem("module-position");

              setTimeout(() => {
                Router.push(
                  "/admin-portal/course-library/create-course/module-preference"
                );
              }, 1300);
            } else {
              setTimeout(() => {
                Router.push(
                  {
                    pathname: "/admin-portal/course-library/all-courses",
                  },
                  "/admin-portal/course-library/all-courses"
                );
              }, 1300);
            }
          }
        });
      } else {
        const optionsArray = selectedOptions
          .toString()
          .replaceAll(",", "?")
          .replaceAll('"', "");
        const optionsArray1 = selectedOptions.toString();

        createNewCourseForCourseLibrary(
          courseTitle,
          userDetail.tenant_id,
          content,
          userDetail.userToken,

          uploadedFile?.type || "",
          content.content_url,
          uploadedFile,
          // croppedImage,
          uploadedFile !== undefined,
          userDetail.email,
          optionsArray,
          Number(availableCourse.length + 1)
        ).then((res) => {
          setShowLoading(false);
          localStorage.setItem("course-group", optionsArray1);
          console.log("Course response....", res);

          if (res?.data.message === "Course created successfully") {
            setSaveAndAddAnother(addTask);
            setProcessSuccessful(true);
            setTimeout(() => {
              if (addTask) {
                localStorage.setItem("courselibrary-status", "new-course");
                localStorage.setItem(
                  "courselibrary-course_id",
                  res?.data?.course.id
                );
                Router.push(
                  {
                    pathname:
                      "/admin-portal/course-library/create-course/module-preference",
                  },
                  "/admin-portal/course-library/create-course/module-preference"
                );
              } else {
                Router.push(
                  {
                    pathname: "/admin-portal/course-library/all-courses",
                  },
                  "/admin-portal/course-library/all-courses"
                );
              }
            }, 1300);
          } else if (res?.data.message === "Maximum courses reached") {
            //  setDisplayUpgradeModal(true);
          } else {
            console.log(res);
          }
        });
      }
    }
  };

  const resetImage = () => {
    setImage(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setUploadedFile(undefined);
    setCroppedAreaPixels(null);
    setImageLoaded(false);
  };

  const enableButtonState = () => {
    // setDisableValue(
    //   courseTitle === initialTitle ||
    //     selectedOptions.length === optionLength ||
    //     // content === initialContent ||
    //     content.toString() === "<p><br></p>"
    // );
  };

  useEffect(() => {
    setDisableValue(content === initialContent && courseTitle === initialTitle);
  }, [content, courseTitle]);

  useEffect(() => {
    setSelectedOptions(mode === "Edit" ? selectedCourse.group.split("?") : []);
    setOptionLength(
      mode === "Edit" ? selectedCourse.group.split("?").length : 0
    );
  }, []);

  useEffect(() => {
    setDisableValue(selectedOptions.length === optionLength);
  }, [selectedOptions]);

  useEffect(() => {
    setDisableValue(false);
  }, [uploadedFile]);

  const closeProcessSuccessful = () => {
    setProcessSuccessful(false);
  };

  const postGroupCreation = () => {
    getAllUserGroup(userDetail.userToken).then((response3) => {
      setAvailableGroups(response3?.data?.groups);
      setDisplayGroupModal(false);
    });
  };

  const handleChildClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
  };

  const closeAlert = () => {
    setDisplayAlert(false);
    Router.replace("/admin-portal/course-library/all-courses");
  };

  const continueEditing = () => {
    setDisplayAlert(false);
  };

  // const getCroppedImg = async (
  //   imageSrc: string,
  //   crop: {
  //     x: number;
  //     y: number;
  //     width: number;
  //     height: number;
  //   }
  // ) => {
  //   const image = new Image();
  //   image.src = imageSrc;

  //   await new Promise((resolve) => {
  //     image.onload = resolve;
  //   });

  //   const canvas = document.createElement("canvas");

  //   const ctx = canvas.getContext("2d");

  //   if (!ctx) {
  //     throw new Error("Canvas context is null");
  //   }

  //   canvas.width = crop.width;
  //   canvas.height = crop.height;

  //   ctx.drawImage(
  //     image,
  //     crop.x,
  //     crop.y,
  //     crop.width,
  //     crop.height,
  //     0,
  //     0,
  //     crop.width,
  //     crop.height
  //   );

  //   return new Promise<Blob | null>((resolve) => {
  //     canvas.toBlob((blob) => {
  //       resolve(blob);
  //     }, "image/jpeg");
  //   });
  // };

  const getCroppedImg = async (
    imageSrc: string,
    cropMain: CropArea
  ): Promise<File | null> => {
    const imageMain = new Image();

    imageMain.src = imageSrc;

    await new Promise((resolve) => {
      imageMain.onload = resolve;
    });

    const canvas = document.createElement("canvas");

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Canvas context is null");
    }

    canvas.width = cropMain.width;
    canvas.height = cropMain.height;

    ctx.drawImage(
      imageMain,
      cropMain.x,
      cropMain.y,
      cropMain.width,
      cropMain.height,
      0,
      0,
      cropMain.width,
      cropMain.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve(null);
          return;
        }

        const file = new File([blob], "cropped-image.jpg", {
          type: "image/jpeg",
        });

        resolve(file);
      }, "image/jpeg");
    });
  };

  const handleCropImage = async () => {
    if (!image || !croppedAreaPixels) return;

    const croppedFile = await getCroppedImg(image, croppedAreaPixels);

    if (!croppedFile) return;

    console.log(croppedFile);

    const formData = new FormData();

    formData.append("image", croppedFile);

    setUploadedFile(croppedFile);

    // setImage(croppedFile)

    // send to backend
  };

  const viewImage = async () => {
    // set image to display
    if (!image || !croppedAreaPixels) return;
    const croppedFile = await getCroppedImg(image, croppedAreaPixels);

    if (croppedFile) {
      const imageUrl = URL.createObjectURL(croppedFile);

      setCroppedImage(imageUrl);
    }
    setDisplayViewImageModal(true);
  };

  const handleClick = () => {
    fileInputRef?.current?.click();
  };

  const handleImageChange = (event: any) => {
    setDisplayViewImageModal(false);
    if (event.target.files[0] !== undefined) {
      setUploadedFile(event.target.files[0]);

      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // const handleCropImage = async () => {
  //   if (!image || !croppedAreaPixels) return;

  //   const cropped = await getCroppedImg(
  //     image,
  //     croppedAreaPixels
  //   );

  //   if (!cropped) return;

  //   const imageUrl = URL.createObjectURL(cropped);
  //   setCroppedImage(imageUrl);
  // };

  useEffect(() => {
    if (image) {
      setImageLoaded(true);
    }
    // else{
    //   setImageLoaded(false)
    // }
  }, [image]);

  if (ReactQuill) {
    return (
      <Backdrop>
        {displayGroupModal && (
          <div className="w-[60%] bg-white rounded-lg flex flex-col px-8">
            <div className="w-full bg-white h-[80%] rounded-[8px] flex flex-col gap-y-[24px] justify-center items-center">
              <CreateUserGroupModal
                ReactQuill={ReactQuill}
                isMobile={isMobile}
                token={userDetail.userToken}
                availableGroup={availableGroups}
                mode={"New"}
                target={"modal"}
                setDisplayModal={setDisplayGroupModal}
                callBack={postGroupCreation}
              />
            </div>
          </div>
        )}

        {processSuccessful && (
          <ProcessSuccessfulModal
            closeModal={closeProcessSuccessful}
            action={"SaveCourse"}
            saveNaddAnother={saveNaddAnother}
          />
        )}

        {showLoading && (
          <Backdrop>
            <LoadingState />
          </Backdrop>
        )}

        {displayAlert && (
          <AlertModal
            closeModal={closeAlert}
            featureTarget="Danger"
            primaryAction={continueEditing}
            title={"Unsaved Courses!"}
            message={
              "You haven’t saved this course yet. Leaving now will discard your progress."
            }
          />
        )}

        {!displayGroupModal && (
          <div className={styles.frame}>
            <div
              className={styles.innerFrameOutter}
              onClick={() => {
                if (courseTitle === "") {
                  Router.replace("/admin-portal/course-library/all-courses");
                } else {
                  setDisplayAlert(true);
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={() => {}}
            >
              <div
                className={styles.innerFrame}
                onClick={handleChildClick}
                role="button"
                tabIndex={0}
                onKeyDown={() => {}}
              >
                <div className={styles.innerFrameTop}>
                  <div className={styles.titleBar}>
                    <span className="text-[#3c3c3c] text-2xl phone:text-base font-bold">
                      {mode === "Edit" ? "Edit" : "Create"} Course
                    </span>
                    <span>
                      <CloseButton
                        onclick={() => {
                          if (courseTitle === "") {
                            Router.replace(
                              "/admin-portal/course-library/all-courses"
                            );
                          } else {
                            setDisplayAlert(true);
                          }
                        }}
                      />
                    </span>
                  </div>

                  <div
                    className={`w-full ${
                      targetApp === "Course-Manager"
                        ? "  mt-16 mb-4 phone:mt-10"
                        : "mt-[32px]"
                    }`}
                  >
                    <div className="w-[90%] phone:w-full ">
                      <CrestAgileInput
                        variant="text"
                        height="medium"
                        width="full"
                        getInputedValue={setCourseTitle}
                        value={courseTitle}
                        label="Course Name"
                        required
                        isEmpty={courseTitleIsEmpty}
                        placeholder="Enter Course Name within 60 words"
                        actionCallBack={enableButtonState}
                        id="courseTitleid"
                        textLimit={60}
                        errMsg={erroMessage}
                      />
                    </div>
                    <div className="w-[90%] phone:w-full flex justify-end pr-2 text-[#555555] text-lg font-normal">
                      {`${courseTitle.length}/60`}
                    </div>
                  </div>

                  {targetApp === "Course-Library" && (
                    <div className="w-full flex flex-col mb-4">
                      <div className="w-[90%] phone:w-full mb-[16px] ">
                        <SelectBoxWithCheckBox
                          selectedOptions={selectedOptions}
                          setSelectedOptions={setSelectedOptions}
                          availableOptions={availableGroups}
                          userGroupIsEmpty={userGroupIsEmpty}
                          setDisplayGroupModal={setDisplayGroupModal}
                        />
                      </div>

                      <div className="w-[90%]">
                        <CourseManagementFileUploader
                          type="image"
                          jpg
                          png
                          webp
                          maximumFileSize="10Mb"
                          uploadFile={setUploadedFile}
                          uploadedFileName={uploadedFile}
                          fileUploadSuccess={false}
                          deleteUploadFile={() => {}}
                          mode={mode === "New" ? "New" : "Edit"}
                          uploading={false}
                          progress={0}
                          timeLeft={0}
                          videoAlreadyUploaded={0}
                          setImage={setImage}
                          viewImage={viewImage}
                        />

                        {imageLoaded && (
                          <Backdrop>
                            <div className="w-[50%] phone:w-[90%] h-auto bg-white rounded-lg pb-4 flex flex-col justify-center items-center">
                              <div className="w-full h-[73px] flex justify-between items-center px-8">
                                <span className="text-[#262626] text-[24px] font-bold  ">
                                  Crop Image
                                </span>
                                <CloseButton
                                  onclick={() => {
                                    //  handleCropImage()
                                    resetImage();
                                    setImageLoaded(false);
                                  }}
                                />
                              </div>
                              <div className="w-full h-[1px] border border-[#C2C2C2] mb-8" />
                              {image && (
                                <div className="w-full flex justify-center flex-col items-center ">
                                  <div className="relative w-[90%] h-[440px] phone:h-[350px] ">
                                    {/* <div style={{ position: "relative", width: 300, height: 148 }}></div> */}
                                    <Cropper
                                      image={image}
                                      crop={crop}
                                      zoom={zoom}
                                      aspect={1.8}
                                      // aspect={4 / 3} // match your div ratio
                                      onCropChange={setCrop}
                                      onZoomChange={setZoom}
                                      onCropComplete={onCropComplete}
                                    />
                                  </div>
                                  <div className="w-full pl-[5%] my-4">
                                    <span className="text-[16px] text-[#555555]  ">
                                      Images are displayed at a 3:2 aspect
                                      ratio.
                                    </span>
                                  </div>
                                  <div className="w-full flex phone:flex-col phone:gap-y-3 justify-between px-[5%]">
                                    <span className="flex phone:flex-col phone:gap-y-3 gap-x-3 items-center">
                                      {/* Zoom In */}
                                      <Button
                                        variant="zoomBtn"
                                        width={isMobile ? "full" : "normal"}
                                        onClick={() =>
                                          setZoom((prev) =>
                                            Math.min(prev + 0.2, 3)
                                          )
                                        }
                                      >
                                        <img
                                          src="/icons/image-cropper/search-zoom-in.svg"
                                          width={16}
                                          height={16}
                                          alt="zoom"
                                        />
                                        <p className="px-2 phone:w-full phone:text-center whitespace-nowrap">
                                          Zoom in
                                        </p>
                                      </Button>

                                      {/* Zoom Out */}

                                      <Button
                                        variant="zoomBtn"
                                        width={isMobile ? "full" : "normal"}
                                        onClick={() =>
                                          setZoom((prev) =>
                                            Math.max(prev - 0.2, 1)
                                          )
                                        }
                                      >
                                        <img
                                          src="/icons/image-cropper/search-zoom-out.svg"
                                          width={16}
                                          height={16}
                                          alt="zoom"
                                        />
                                        <p className="px-2 phone:w-full phone:text-center whitespace-nowrap">
                                          Zoom out
                                        </p>
                                      </Button>
                                    </span>

                                    {/* Crop Button */}
                                    <Button
                                      variant="primaryPrimaryTwo500"
                                      width={isMobile ? "full" : "normal"}
                                      onClick={() => {
                                        handleCropImage();
                                        setImageLoaded(false);
                                      }}
                                      id="cropImageBtn"
                                    >
                                      <img
                                        src="/icons/image-cropper/crop.svg"
                                        width={16}
                                        height={16}
                                        alt="crop"
                                      />
                                      <p className="px-2 phone:w-full phone:text-center ">
                                        Crop Image
                                      </p>
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </Backdrop>
                        )}

                        {displayViewImageModal && (
                          <Backdrop>
                            <div className="w-[50%] phone:w-[90%] h-auto bg-white rounded-lg phone:p-4  p-8 flex flex-col justify-center gap-y-8 items-center">
                              <div className="w-full h-[73px] phone:h-[60px] flex justify-between items-center px-8 bg-[#F5F5F5] rounded-lg ">
                                <span className="text-[#262626] text-[24px] font-bold  ">
                                  Cover Image
                                </span>
                                <CloseButton
                                  onclick={() => {
                                    setDisplayViewImageModal(false);
                                  }}
                                />
                              </div>

                              <div className="w-full h-[420px] phone:h-[200px] bg-[#F5F5F5] rounded-lg">
                                {croppedImage && (
                                  <img
                                    src={croppedImage}
                                    alt="Cropped"
                                    style={{
                                      borderRadius: "10px",
                                      width: "100%",
                                      height: "100%",
                                      objectFit: "cover",
                                    }}
                                  />
                                )}
                              </div>
                              <div className="w-full h-[1px] border border-[#C2C2C2] " />
                              <div className="w-full h-[48px] phone:h-auto flex justify-end">
                                <span className="phone:w-full flex phone:flex-col gap-x-4 phone:gap-y-3">
                                  <Button
                                    variant="secondaryRed500"
                                    width={isMobile ? "full" : "normal"}
                                    onClick={() => {
                                      resetImage();
                                      setDisplayViewImageModal(false);
                                    }}
                                  >
                                    <span className="w-full flex items-center justify-center">
                                      <img
                                        src="/icons/trash-red.svg"
                                        width={16}
                                        height={16}
                                        alt="remove"
                                      />
                                      <p className="py-1 px-2 phone:text-center">
                                        Remove
                                      </p>
                                    </span>
                                  </Button>

                                  <input
                                    type="file"
                                    ref={fileInputRef}
                                    style={{ display: "none" }}
                                    onChange={handleImageChange}
                                  />

                                  <Button
                                    variant="primaryPrimaryTwo500"
                                    width={isMobile ? "full" : "normal"}
                                    onClick={() => {
                                      handleClick();
                                    }}
                                    id=""
                                  >
                                    <span className="w-full flex items-center justify-center">
                                      <img
                                        src="/icons/refresh.svg"
                                        width={16}
                                        height={16}
                                        alt="remove"
                                      />
                                      <p className="px-2 phone:text-center ">
                                        Replace
                                      </p>
                                    </span>
                                  </Button>
                                </span>
                              </div>
                            </div>
                          </Backdrop>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="w-full ">
                    <div className="w-[90%] flex flex-col phone:w-full">
                      <div className="font-semibold text-[#262626] text-base">
                        Course Overview{" "}
                        <span className="text-[#ff352d] text-base font-medium">
                          *
                        </span>
                      </div>

                      <ReactQuill
                        theme="snow"
                        className="custom-editor"
                        value={content}
                        onChange={setContent}
                        id="courseDescriptionId"
                      />
                    </div>
                  </div>
                </div>

                <div className="w-full h-24 px-12 pt-4 pb-8 phone:pb-2 gap-2 phone:px-4 phone:gap-2 border-t mt-4 flex justify-end phone:justify-start phone:flex-col-reverse phone:my-4 items-center">
                  <div className=" phone:w-full phone:mr-0 ">
                    <Button
                      variant="secondaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      disabled={disableValue}
                      onClick={() => {
                        localStorage.setItem("saveNAddTask", "true");
                        saveAndAddTask(true);
                      }}
                      id="SaveCourseAndAddModuleButtonId"
                    >
                      <p className="px-4 phone:w-full phone:text-center ">
                        {mode === "Edit"
                          ? "Save Changes & Add Module"
                          : "Save & Add Module"}
                      </p>
                    </Button>
                  </div>
                  <div className=" phone:w-full phone:mr-0">
                    <Button
                      variant="primaryPrimaryTwo500"
                      width={isMobile ? "full" : "normal"}
                      disabled={disableValue}
                      onClick={() => {
                        localStorage.setItem("saveNAddTask", "false");
                        saveAndAddTask(false);
                      }}
                      id="SaveCourseButtonId"
                    >
                      <p className="px-4 phone:w-full phone:text-center ">
                        {mode === "Edit" ? "Save Changes" : "Save"}
                      </p>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Backdrop>
    );
  }
  return (
    <Backdrop>
      <LoadingSpinner />
    </Backdrop>
  );
}

export default CreateCourseTitleModal;
