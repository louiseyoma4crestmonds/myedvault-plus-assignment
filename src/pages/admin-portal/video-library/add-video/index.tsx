import { useEffect, useRef, useState } from "react";
import { useOnClickOutside } from "usehooks-ts";
import { useSession } from "next-auth/react";
import Image from "next/image";
// import Script from "next/script";
import { endpointUrl } from "src/services/connection";
import axios from "axios";
import Router from "next/router";
import {
  getAllTenantCategories,
  createCategory,
} from "src/pages/api/videos/admin";
import Button from "src/Admin/atoms/Button";
import CrestAgileInput from "src/Admin/atoms/CrestAgileInput";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import FileUpload from "src/Admin/organisms/FileUpload";
import NewHost from "src/Admin//organisms/NewHost";
import Navigation from "src/Admin/organisms/Navigation";
import { processFileSize } from "src/services/utilities/processFileSize";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
// import Modal from "src/Candidate/molecules/Modal";
import Modal from "@/sharedComponents/molecules/Modal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
import HeadingPanel from "@/admin/atoms/HeadingPanel/HeadingPanel";
import NewModal from "@/sharedComponents/molecules/NewModal/NewModal";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import Warning from "@/admin/atoms/Icons/Warning";
import Loading from "public/images/loading.gif";
import SelectedFile from "@/admin/organisms/SelectedFile";

function AddVideo(): JSX.Element {
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";

  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [saveAndAddAnother, setSaveAndAddAnother] = useState<boolean>(true);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);

  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false);
  const [showTrialAccountUpgradeModal, setShowTrialAccountUpgradeModal] =
    useState<boolean>(false);

  const [uploading, setUploading] = useState(false);
  const [showLeavePageModal, setShowLeavePageModal] = useState(false);
  const [showOnGoingUploadModal, setShowOnGoingUploadModal] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [preparingUpload, setPreparingUpload] = useState(false);

  console.log(setShowLoading);

  // Progress data
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoUploadTimeLeft, setVideoUploadTimeLeft] = useState(0);
  const [videoAlreadyUploaded, setVideoAlreadyUploaded] = useState(0);
  const [thumbnailProgress, setThumbnailProgress] = useState(0);
  const [thumbnailUploadTimeLeft, setThumbnailUploadTimeLeft] = useState(0);
  const [thuumbnailAlreadyUploaded, setThumbnailAlreadyUploaded] = useState(0);

  // Form data definitions
  const [videoTitle, setVideoTitle] = useState<string>("");
  const [videoDescription, setVideoDescription] = useState<string>("");
  const [videoAuthor, setVideoAuthor] = useState<string>("");
  const [videoTags, setVideoTags] = useState<string>("");
  const [categoryName, setVideoCategory] = useState<string>("");
  const [videoDuration, setVideoDuration] = useState<any>(0);
  const [categoryId, setCategoryId] = useState<any>();
  const [videoThumbnailUpload, setVideoThumbNailUpload] =
    useState<any>("undefined");
  const [videoThumbnailChosen, setVideoThumbnailChosen] =
    useState<boolean>(false);
  const [videoUpload, setVideoUpload] = useState<any>("undefined");
  const [videoChosen, setVideoChosen] = useState<boolean>(false);
  const [videoThumbnailFileSize, setVideoThumbnailFileSize] =
    useState<string>("");
  const [videoFileSize, setVideoFileSize] = useState<string>("");

  useEffect(() => {
    if (
      videoTitle !== "" &&
      videoDescription !== "" &&
      videoAuthor !== "" &&
      categoryId !== "" &&
      // videoDuration !== "" &&
      videoUpload !== undefined
    ) {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  }, [
    videoTitle,
    videoDescription,
    videoAuthor,
    categoryId,
    videoDuration,
    videoUpload,
  ]);

  const [showCreateNewHost, setShowCreateNewHost] = useState<boolean>(false);

  const [categories, setCategories] = useState<any>([]);

  const subNavigationItems: any = ["videos", "category"];
  const breadCrumbs: any = ["Home", "Video Library", "Add Video"];

  useEffect(() => {
    if (token !== undefined) {
      getAllTenantCategories(token, "NotAll").then((response: any) => {
        if (response?.status === 200) {
          try {
            setCategories(response?.data.data[0]);
            // setCategoryId(response?.data?.data[0][0]?.id);
          } catch (_error) {
            console.log(_error);
          }
        }
      });
    }
  }, [token, showSavedModal]);

  useEffect(() => {
    if (videoUpload !== "undefined") {
      setVideoChosen(true);
      const videoElement = document.createElement("video");
      videoElement.preload = "metadata";
      videoElement.onloadedmetadata = () => {
        window.URL.revokeObjectURL(videoElement.src);
        setVideoDuration(videoElement.duration);
      };
      videoElement.src = URL.createObjectURL(videoUpload);
    }
  }, [videoUpload]);

  useEffect(() => {
    if (videoThumbnailUpload !== "undefined") {
      setVideoThumbnailChosen(true);
    }
  }, [videoThumbnailUpload]);

  const handleSaveVideo = async (event: any) => {
    event?.preventDefault();
    setUploading(true);
    setPreparingUpload(true);
    setShowOnGoingUploadModal(true);
    const startTime = Date.now();
    let gottenPresignedUrl = false;
    let videoPresignedUrl = "";
    let thumbnailPresignedUrl = "";
    const response: any = await axios
      .post(
        `${endpointUrl}/video-library/create-video`,
        {
          videoTitle,
          videoDescription,
          videoAuthor,
          videoTags,
          categoryId,
          videoDuration,
          videoThumbnailUploadName: videoThumbnailUpload.name,
          videoThumbnailContentType: videoThumbnailUpload.type,
          videoThumbnailChosen,
          videoFileSize,
          videoThumbnailFileSize,
          videoUploadName: videoUpload.name,
          videoUploadContentType: videoUpload.type,
          videoChosen,
        },
        {
          headers: {
            Authorization: `Token ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      )
      .then((res) => {
        if (res?.data?.code === 201) {
          setPreparingUpload(false);
          gottenPresignedUrl = true;
          thumbnailPresignedUrl = res.data.thumbnail_presigned_url;
          videoPresignedUrl = res.data.video_presigned_url;
        } else if (res?.data?.message === "Trial Limit Excedded") {
          setPreparingUpload(false);
          setShowOnGoingUploadModal(false);
          setUploading(false);
          setShowTrialAccountUpgradeModal(true);
        } else {
          setPreparingUpload(false);
          setShowOnGoingUploadModal(false);
          setUploading(false);
          setShowSaveFailed(true);
          setTimeout(() => {
            setShowSaveFailed(false);
          }, 3000);
        }
      });

    console.log(response);

    if (gottenPresignedUrl) {
      if (thumbnailPresignedUrl === "not_specified") {
        setThumbnailProgress(-1);
      } else {
        await axios.put(thumbnailPresignedUrl, videoThumbnailUpload, {
          headers: {
            "Content-Type": videoThumbnailUpload.type,
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / (progressEvent.total || 1)
            );
            const fileUploaded: any = processFileSize(progressEvent.loaded);
            setThumbnailAlreadyUploaded(fileUploaded);
            setThumbnailProgress(percentCompleted);
            setThumbnailUploadTimeLeft(
              getUploadTimeLeft(
                startTime,
                progressEvent.loaded,
                progressEvent.total || 1
              )
            );
          },
        });
      }

      await axios.put(videoPresignedUrl, videoUpload, {
        headers: {
          "Content-Type": videoUpload.type,
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          const fileUploaded: any = processFileSize(progressEvent.loaded);
          setVideoAlreadyUploaded(fileUploaded);
          setVideoProgress(percentCompleted);
          setVideoUploadTimeLeft(
            getUploadTimeLeft(
              startTime,
              progressEvent.loaded,
              progressEvent.total || 1
            )
          );
        },
      });
    }
  };

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  useEffect(() => {
    if (videoProgress === 100 && thumbnailProgress === 100) {
      setShowSavedModal(true);
      setShowOnGoingUploadModal(false);
      setTimeout(() => {
        setShowSavedModal(false);
        if (saveAndAddAnother) {
          Router.reload();
        } else {
          Router.push({ pathname: "/admin-portal/video-library/videos" });
        }
      }, 2000);
    } else if (videoProgress === 100 && thumbnailProgress === -1) {
      setShowSavedModal(true);
      setShowOnGoingUploadModal(false);
      setTimeout(() => {
        setShowSavedModal(false);
        if (saveAndAddAnother) {
          Router.reload();
        } else {
          Router.push({ pathname: "/admin-portal/video-library/videos" });
        }
      }, 2000);
    }
  }, [videoProgress, thumbnailProgress]);

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    setShowCreateCategoryModal(false);
  });

  return (
    <Navigation
      activeNavigationPaneItem={"video-library"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="videos"
      breadCrumbs={breadCrumbs}
      title="Add Video - Admin"
    >
      <div className=" ">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        {showCreateNewHost ? (
          <Backdrop>
            <div className="w-[800px] px-4 py-8 ">
              <NewHost
                created={() => {}}
                show={setShowCreateNewHost}
                variant="modal"
              />
            </div>
          </Backdrop>
        ) : (
          <div className="h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)] px-4 phone:px-2">
            <div className="w-full">
              <form onSubmit={handleSaveVideo}>
                <div className="w-full py-4 font-bold text-xl">Add Video</div>
                <div className="space-y-6">
                  <div className="w-full flex bg-white  h-auto rounded-lg">
                    <div className="w-full p-8 phone:p-4 space-y-8 phone:space-y-4">
                      <HeadingPanel Heading="Upload Video" required />

                      <div className="w-full">
                        <FileUpload
                          id="videoInput"
                          type="video"
                          mkv
                          mp4
                          webp
                          maximumFileSize="2GB"
                          fileSize={videoUpload?.size || ""}
                          uploadedFileSize={setVideoFileSize}
                          uploadFile={setVideoUpload}
                          uploadedFileName={"undefined"}
                          fileUploadSuccess={false}
                          deleteUploadFile={() => {}}
                          progress={videoProgress}
                          totalToUpload={""}
                          alreadyUploaded={videoAlreadyUploaded}
                          timeLeft={videoUploadTimeLeft}
                          uploading={uploading}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex bg-white rounded-lg">
                    <div className="w-full p-8 phone:p-4 space-y-8 phone:space-y-4">
                      <HeadingPanel Heading="Video Content" />
                      <div className="space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                        <div className="w-full flex flex-row phone:gap-y-4 gap-x-2 phone:gap-x-0 phone:flex-col">
                          <div className="basis-full">
                            <CrestAgileInput
                              id="videoTitle"
                              textLimit={255}
                              label="Title"
                              placeholder="Enter Video Title"
                              value={videoTitle}
                              getInputedValue={setVideoTitle}
                              variant="text"
                              width="full"
                              height="small"
                            />
                          </div>
                          {/*
                          <div className="basis-full">
                            
                            <CrestAgileInput
                              id="videoDuration"
                              textLimit={255}
                              label="Duration (HH:MM:SS)"
                              placeholder={"Video duration"}
                              value={videoDuration}
                              getInputedValue={setVideoDuration}
                              variant="text"
                              width="full"
                              height="small"
                            />
                            
                          </div>
                          */}
                        </div>

                        <CrestAgileInput
                          id="videoDescription"
                          textLimit={5000}
                          label="Description"
                          placeholder="Provide a brief description of the video, highlighting key activities and purpose..."
                          value={videoDescription}
                          getInputedValue={setVideoDescription}
                          variant="textarea"
                          width="full"
                          height="small"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex bg-white rounded-lg">
                    <div className="w-full p-8 phone:p-4 space-y-8 phone:space-y-8">
                      <HeadingPanel Heading="Video Attribute" />
                      <div className="space-y-4 pb-6 w-full">
                        <CrestAgileInput
                          id="videoAuthor"
                          textLimit={255}
                          label="Author"
                          placeholder="Enter Video Author"
                          value={videoAuthor}
                          getInputedValue={setVideoAuthor}
                          variant="text"
                          width="full"
                          height="small"
                        />
                        <div className="w-full">
                          <div className="text-neutral-800 font-medium text-base">
                            Video Cover Image
                          </div>
                          <FileUpload
                            id="thumbnailInput"
                            type="image"
                            jpg
                            png
                            maximumFileSize="2GB"
                            fileSize={videoThumbnailUpload?.size || ""}
                            progress={thumbnailProgress}
                            uploadedFileSize={setVideoThumbnailFileSize}
                            uploadFile={setVideoThumbNailUpload}
                            uploadedFileName={"undefined"}
                            fileUploadSuccess={false}
                            alreadyUploaded={thuumbnailAlreadyUploaded}
                            totalToUpload={""}
                            timeLeft={thumbnailUploadTimeLeft}
                            deleteUploadFile={() => {}}
                            uploading={uploading}
                          />
                        </div>

                        <CrestAgileInput
                          id="videoTag"
                          textLimit={255}
                          label="Video #Tags"
                          placeholder="#Tag1, #Tag2, #Tag3"
                          value={videoTags}
                          getInputedValue={setVideoTags}
                          variant="text"
                          width="full"
                          height="small"
                          required={false}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex bg-white rounded-lg">
                    <div className="w-full p-8 phone:p-4  space-y-8 phone:space-y-4 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                      <HeadingPanel Heading="Video Category" />
                      {categories.length > 0 ? (
                        <div className="space-y-0 phone:space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                          <div className="w-full flex flex-row gap-x-4 phone:gap-x-0 phone:flex-col phone:gap-y-3">
                            <div id="categoryDropDown" className="basis-5/12">
                              <CrestAgileInput
                                id="category"
                                textLimit={255}
                                label="Category"
                                variant="selectBox"
                                selectOptions={categories?.map(
                                  (n: any) => n.name + "-" + n.id
                                )}
                                preSelection={"----------"}
                                getInputedValue={setCategoryId}
                                height="small"
                                width="full"
                                required={false}
                              />
                            </div>

                            <div className="basis-6/12 space-y-0 phone:space-y-3 mt-5 phone:mt-0">
                              <Button
                                id="createNewCategoryButton"
                                variant="secondaryPrimaryTwo500"
                                onClick={() => {
                                  setShowCreateCategoryModal(true);
                                }}
                              >
                                <div className="flex gap-x-1.5">
                                  <div>+</div>
                                  <div>Create New Category</div>
                                </div>
                              </Button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full py-24 space-y-6  text-center text-white900 bg-white200">
                          <div className="w-full flex place-content-center">
                            <div>
                              <svg
                                width="48"
                                height="49"
                                viewBox="0 0 48 49"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  opacity="0.4"
                                  d="M37.3399 4.4856H33.5399C29.1799 4.4856 26.8799 6.7856 26.8799 11.1456V14.9456C26.8799 19.3056 29.1799 21.6056 33.5399 21.6056H37.3399C41.6999 21.6056 43.9999 19.3056 43.9999 14.9456V11.1456C43.9999 6.7856 41.6999 4.4856 37.3399 4.4856Z"
                                  fill="#555555"
                                />
                                <path
                                  opacity="0.4"
                                  d="M14.48 27.3456H10.68C6.3 27.3456 4 29.6456 4 34.0056V37.8056C4 42.1856 6.3 44.4856 10.66 44.4856H14.46C18.82 44.4856 21.12 42.1856 21.12 37.8256V34.0256C21.14 29.6456 18.84 27.3456 14.48 27.3456Z"
                                  fill="#555555"
                                />
                                <path
                                  d="M12.58 21.6456C17.3186 21.6456 21.16 17.8042 21.16 13.0656C21.16 8.32699 17.3186 4.4856 12.58 4.4856C7.8414 4.4856 4 8.32699 4 13.0656C4 17.8042 7.8414 21.6456 12.58 21.6456Z"
                                  fill="#555555"
                                />
                                <path
                                  d="M35.4198 44.4856C40.1584 44.4856 43.9998 40.6442 43.9998 35.9056C43.9998 31.167 40.1584 27.3256 35.4198 27.3256C30.6812 27.3256 26.8398 31.167 26.8398 35.9056C26.8398 40.6442 30.6812 44.4856 35.4198 44.4856Z"
                                  fill="#555555"
                                />
                              </svg>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="text-sm font-bold">
                              No Category Created Yet
                            </div>
                            <div className="text-xs font-normal text-white700">
                              Click on the button below to add category
                            </div>
                            <div>
                              <Button
                                variant="primaryBlue500"
                                onClick={() => {
                                  setShowCreateCategoryModal(true);
                                }}
                              >
                                <div className="flex gap-x-2 text-white50">
                                  <div>+</div>
                                  <div>Create category</div>
                                </div>
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="w-full mt-6 pb-8 space-y-2 hidden phone:inline-block flex  phone:flex-col phone:pb-32">
                  <div
                    className={
                      showSaveButton ? "" : "opacity-50 pointer-events-none"
                    }
                    id="saveButton"
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setSaveAndAddAnother(false);
                    }}
                    onClick={() => {
                      setSaveAndAddAnother(false);
                    }}
                  >
                    <button type="submit" className="w-full">
                      <Button variant="primaryBlue500" width="full">
                        <ButtonText>Save</ButtonText>
                      </Button>
                    </button>
                  </div>

                  <div
                    className={
                      showSaveButton ? "" : "opacity-50 pointer-events-none"
                    }
                    id="saveAndAddAnotherButton"
                    tabIndex={0}
                    role="button"
                    onKeyDown={() => {
                      setSaveAndAddAnother(true);
                    }}
                    onClick={() => {
                      setSaveAndAddAnother(true);
                    }}
                  >
                    <button type="submit" className="w-full">
                      <Button variant="secondaryPrimaryTwo500" width="full">
                        <ButtonText>Save and add another</ButtonText>
                      </Button>
                    </button>
                  </div>
                  <div>
                    <Button
                      id="backButton"
                      onClick={() => {
                        Router.back();
                      }}
                      variant="secondaryRed500"
                      width="full"
                    >
                      <ButtonText>Back</ButtonText>
                    </Button>
                  </div>
                </div>
                <div className="w-full mt-6 pb-8 space-y-2 visible phone:hidden flex   justify-between">
                  <div className="self-center">
                    <Button
                      id="webCancelButton"
                      onClick={() => {
                        Router.back();
                      }}
                      variant="secondaryRed500"
                      width="full"
                    >
                      <ButtonText>Back</ButtonText>
                    </Button>
                  </div>

                  <div
                    className={
                      showSaveButton && !uploading
                        ? "self-center flex gap-x-8"
                        : uploading
                        ? "opacity-50 pointer-events-none self-center flex gap-x-8"
                        : "opacity-50 pointer-events-none self-center flex gap-x-8"
                    }
                  >
                    <div
                      id="webSaveAndAddAnotherButton"
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {
                        setSaveAndAddAnother(true);
                      }}
                      onClick={() => {
                        setSaveAndAddAnother(true);
                      }}
                    >
                      <button type="submit" className="w-full">
                        <Button variant="secondaryPrimaryTwo500" width="full">
                          <ButtonText>Save and add another</ButtonText>
                        </Button>
                      </button>
                    </div>
                    <div
                      id="webSaveButton"
                      tabIndex={0}
                      role="button"
                      onKeyDown={() => {
                        setSaveAndAddAnother(false);
                      }}
                      onClick={() => {
                        setSaveAndAddAnother(false);
                      }}
                    >
                      <button type="submit" className="w-full">
                        <Button variant="primaryBlue500" width="full">
                          <ButtonText>
                            {uploading
                              ? `Saving...(${videoProgress}%)`
                              : "Save"}
                          </ButtonText>
                        </Button>
                      </button>
                    </div>
                  </div>
                </div>
              </form>
              <div className="w-full">
                {showSavedModal ? (
                  <ProcessSuccessfulModal
                    closeModal={() => {
                      setShowSavedModal(false);
                    }}
                    action="Saved"
                  />
                ) : null}
                {showSaveFailed ? (
                  <Modal
                    isOpen
                    onClose={() => {
                      setShowSaveFailed(false);
                    }}
                  >
                    <div className="space-y-4 w-full px-4 text-center flex flex-col place-content-center">
                      <div className="self-center">
                        <WarningSign variant="red" />
                      </div>

                      <div className="text-base font-medium">
                        Failed to add new video{" "}
                      </div>
                    </div>
                  </Modal>
                ) : null}
              </div>
            </div>

            <div>
              {showTrialAccountUpgradeModal ? (
                <TrialAccountUpgradeModal
                  isMobile={isMobile}
                  closeButton={() => {
                    setShowTrialAccountUpgradeModal(false);
                    Router.push({
                      pathname: "/admin-portal/video-library/videos",
                    });
                  }}
                />
              ) : null}
            </div>

            {showCreateCategoryModal ? (
              <Backdrop>
                <div
                  className="w-full h-full"
                  onClick={() => {
                    setShowCreateCategoryModal(false);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={() => {}}
                >
                  <NewModal
                    modalHeading="Create Category"
                    showModal={showCreateCategoryModal}
                    setShowModal={setShowCreateCategoryModal}
                  >
                    <div className="w-full phone:w-full space-y-6">
                      <div className="space-y-8 p-6 w-5/6 phone:w-full">
                        <CrestAgileInput
                          id="nameOfNewCategory"
                          textLimit={255}
                          label="Category Name"
                          placeholder="Enter name of category"
                          value={categoryName}
                          getInputedValue={setVideoCategory}
                          variant="text"
                          width="full"
                          height="small"
                        />
                      </div>
                      <div className="border-b border-b-2" />
                      <div>
                        <div className="w-full flex flex-row-reverse px-8 gap-x-4">
                          <div
                            className={
                              categoryName === ""
                                ? "pointer-events-none opacity-60"
                                : ""
                            }
                          >
                            <Button
                              id="saveNewCategoryButton"
                              width="full"
                              variant="primaryBlue500"
                              onClick={() => {
                                if (token !== "") {
                                  createCategory(token, categoryName).then(
                                    (response: any) => {
                                      if (response?.data?.code === 201) {
                                        setShowCreateCategoryModal(false);
                                        setShowSavedModal(true);
                                        setTimeout(() => {
                                          setShowSavedModal(false);
                                        }, 2000);
                                      } else if (
                                        response?.data?.message ===
                                        "Trial Limit Excedded"
                                      ) {
                                        setShowCreateCategoryModal(false);
                                        setShowTrialAccountUpgradeModal(true);
                                      } else {
                                        setShowSaveFailed(true);
                                        setTimeout(() => {
                                          setShowSaveFailed(false);
                                        }, 3000);
                                      }
                                    }
                                  );
                                }
                              }}
                            >
                              <ButtonText>Save </ButtonText>
                            </Button>
                          </div>
                          <div>
                            <Button
                              id="cancelNewCategoryButton"
                              width="full"
                              variant="secondaryRed500"
                              onClick={() => {
                                setShowCreateCategoryModal(false);
                              }}
                            >
                              <ButtonText>Cancel</ButtonText>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </NewModal>
                </div>
              </Backdrop>
            ) : (
              ""
            )}

            {showLeavePageModal ? (
              <Modal
                isOpen
                onClose={() => {
                  setShowLeavePageModal(false);
                }}
              >
                <div className="space-y-8">
                  <div className="w-full flex place-content-center">
                    <Warning width="96" height="96" color="#FF2728" />
                  </div>

                  <div className="space-y-12">
                    <div className="space-y-2">
                      <div className="text-center text-red500 text-3xl font-bold">
                        Leave Page
                      </div>

                      <div className="flex place-content-center">
                        <div className="w-2/4 text-center text-base font-normal text-black500">
                          Leaving this page will cancel your video/image upload,
                          which is still in progress. Are you certain you want
                          to proceed?
                        </div>
                      </div>
                    </div>

                    <div className="w-full flex place-content-center">
                      <div className="flex gap-x-2">
                        <div>
                          <Button variant="secondaryBlack500" width="normal">
                            Continue Upload
                          </Button>
                        </div>
                        <div className="w-[199px]">
                          <Button variant="primaryRed500" width="full">
                            Leave Page
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Modal>
            ) : showOnGoingUploadModal ? (
              <Modal
                isOpen={showOnGoingUploadModal}
                onClose={() => {
                  setShowOnGoingUploadModal(false);
                }}
              >
                <div className="py-8 space-y-12">
                  <div className="w-full flex place-content-center">
                    <Image src={Loading} width={106} height={106} />
                  </div>
                  <div className="space-y-6">
                    {preparingUpload ? (
                      <div className="text-center space-y-2">
                        <div className="font-medium text-base text-black600">
                          Preparing your upload…
                        </div>
                        <div className="text-sm text-white700">
                          Please wait while we set up your upload.
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          {videoUpload ? (
                            <SelectedFile
                              uploading={uploading}
                              handleDelete={() => {}}
                              progress={videoProgress}
                              timeLeft={videoUploadTimeLeft}
                              showCancelButton={false}
                              showTitle={false}
                              fileName={videoUpload.name}
                              type={videoUpload.type}
                              alreadyUploaded={videoAlreadyUploaded}
                              totalToUpload={""}
                              fileSize={processFileSize(videoUpload.size)}
                              handleClick={() => {}}
                              handleFileChange={() => {}}
                            />
                          ) : (
                            ""
                          )}
                        </div>
                        <div
                          className={thumbnailProgress === -1 ? "hidden" : ""}
                        >
                          {videoThumbnailUpload ? (
                            <SelectedFile
                              uploading={uploading}
                              handleDelete={() => {}}
                              progress={thumbnailProgress}
                              timeLeft={thumbnailUploadTimeLeft}
                              showCancelButton={false}
                              showTitle={false}
                              fileName={videoThumbnailUpload.name}
                              type={videoThumbnailUpload.type}
                              alreadyUploaded={thuumbnailAlreadyUploaded}
                              totalToUpload={""}
                              fileSize={processFileSize(
                                videoThumbnailUpload.size
                              )}
                              handleClick={() => {}}
                              handleFileChange={() => {}}
                            />
                          ) : (
                            ""
                          )}
                        </div>
                      </>
                    )}
                    <div className="w-full border border-dashed" />
                    <div className="text-black600">
                      <div className="font-medium text-lg">
                        While the upload is ongoing...
                      </div>
                      <div className="px-2 font-normal text-base">
                        <div className="flex gap-x-3">
                          <div className="self-center h-1 w-1 rounded-full bg-black600" />
                          <div>
                            You can open a new tab to continue working{" "}
                            <span
                              className="underline text-blue500 cursor-pointer"
                              role="button"
                              tabIndex={0}
                              onKeyDown={() => {}}
                              onClick={() => {
                                window.open(
                                  "/admin-portal/video-library",
                                  "_blank"
                                );
                              }}
                            >
                              Go to your Dashboard
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="px-2 font-normal text-base">
                        <div className="flex gap-x-3">
                          <div className="self-center h-1 w-1 rounded-full bg-black600" />
                          <div>
                            Note that your uploads will continue, we will notify
                            you once uploads are complete.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Modal>
            ) : (
              ""
            )}
          </div>
        )}
        {showLoading ? <LoadingSpinner /> : ""}
      </div>
    </Navigation>
  );
}

export default AddVideo;
