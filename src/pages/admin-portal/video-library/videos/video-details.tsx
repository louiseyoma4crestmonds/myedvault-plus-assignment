import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
// import Script from "next/script";
import Router, { useRouter } from "next/router";
import { endpointUrl } from "src/services/connection";
import axios from "axios";
import Loading from "public/images/loading.gif";
import Button from "src/Admin/atoms/Button";
import CrestAgileInput from "src/Admin/atoms/CrestAgileInput";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import FileUpload from "src/Admin/organisms/FileUpload";
import Navigation from "src/Admin/organisms/Navigation";
import {
  getVideo,
  getAllTenantCategories,
  deleteVideo,
  removeVideoThumbnailFile,
  createCategory,
} from "src/pages/api/videos/admin";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Modal from "@/sharedComponents/molecules/Modal";
import Delete from "@/sharedComponents/atoms/delete";
import NewModal from "@/sharedComponents/molecules/NewModal/NewModal";
import Backdrop from "src/Candidate/molecules/Backdrop";
import { processFileSize } from "src/services/utilities/processFileSize";
import SelectedFile from "@/admin/organisms/SelectedFile";

function VideoDetails(): JSX.Element {
  const router = useRouter();
  const videoId: any = router.query.videoId;
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [videoDuration, setVideoDuration] = useState<string>("");
  // const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);

  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false);

  // Progress data
  const [uploading, setUploading] = useState(false);
  const [showOngoingUploadModal, setShowOngoingUploadModal] = useState(false);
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
  const [videoCategory, setVideoCategory] = useState<string>("");
  const [categoryId, setVideoCategoryId] = useState<string>("");
  const [videoThumbnailUpload, setVideoThumbNailUpload] = useState<any>();
  const [videoUpload, setVideoUpload] = useState<any>();
  const [fileUploadStatus, setFileUploadStatus] = useState<boolean>(false);
  const [thumbnailUploadStatus, setThumbnailUploadStatus] =
    useState<boolean>(false);
  const [uploadedFileName, setUploadedFileName] = useState<any>("");
  const [videoThumbnailName, setVideoThumbnailName] = useState<any>("");
  const [showConfirmDeleteVideo, setShowConfirmDeleteVideo] =
    useState<boolean>(false);
  const [showConfirmDeleteVideoThumbNail, setShowConfirmDeleteVideoThumbNail] =
    useState<boolean>(false);
  const [wantsVideoDeleted, setWantsVideoDeleted] = useState(false);
  const [wantsVideoThumbnailDeleted, setWantsVideoThumbnailDeleted] =
    useState(false);

  const [categories, setCategories] = useState<any>(["f"]);
  const [videoFileSize, setVideoFileSize] = useState<any>("0");
  const [videoThumbnailFileSize, setVideoThumbnailFileSize] =
    useState<any>("0");

  const subNavigationItems: any = ["videos", "category"];
  const breadCrumbs: any = ["Home", "Video Library", "Edit Video", videoTitle];

  // Function to delete video
  const deleteVideoFile = () => {
    if (wantsVideoDeleted) {
      if (token !== undefined && token !== "" && videoId) {
        setShowConfirmDeleteVideo(true);
      }
    }
  };

  const deleteThumbnailVideoFile = () => {
    if (token !== undefined && token !== "" && videoId) {
      setShowConfirmDeleteVideoThumbNail(true);
    }
  };

  useEffect(() => {
    if (token !== undefined) {
      getAllTenantCategories(token, "NotAll").then((response: any) => {
        if (response?.status === 200) {
          setCategories(response?.data.data[0]);
        }
      });
    }
  }, [token]);

  useEffect(() => {
    if (uploadedFileName) {
      if (uploadedFileName === "undefined" || uploadedFileName === "false") {
        setFileUploadStatus(false);
      } else {
        setFileUploadStatus(true);
      }
    }
    if (videoThumbnailName) {
      if (
        videoThumbnailName === "undefined" ||
        videoThumbnailName === "false"
      ) {
        setThumbnailUploadStatus(false);
      } else {
        setThumbnailUploadStatus(true);
      }
    }
  }, [uploadedFileName, videoThumbnailName]);

  useEffect(() => {
    if (wantsVideoDeleted) {
      deleteVideoFile();
      setWantsVideoDeleted(false);
    }
  }, [wantsVideoDeleted]);

  useEffect(() => {
    if (wantsVideoThumbnailDeleted) {
      deleteThumbnailVideoFile();
      setWantsVideoThumbnailDeleted(false);
    }
  }, [wantsVideoThumbnailDeleted]);

  useEffect(() => {
    if (Router.query.videoId && token !== "") {
      getVideo(token, videoId).then((response: any) => {
        setVideoTitle(response?.data?.data[0].title);
        setVideoDescription(response?.data?.data[0].description);
        setVideoTags(response?.data?.data[0].tags);
        setVideoAuthor(response?.data?.data[0].producer);
        setVideoCategory(response?.data?.data[0].category.name);
        setVideoThumbNailUpload(response?.data?.data[0].thumbnail);
        setVideoThumbnailName(response?.data?.data[0].thumbnail);
        setVideoUpload(response?.data?.data[0].source);
        setVideoDuration(response?.data?.data[0].duration);
        setUploadedFileName(response?.data?.data[0].source);
        setVideoThumbnailFileSize(response?.data?.data[0].thumbnail_file_size);
        setVideoFileSize(response?.data?.data[0].file_size);
      });
    }
  }, [token]);

  const handleSaveEvent = async (event: any) => {
    event?.preventDefault();
    setUploading(true);
    setShowOngoingUploadModal(true);
    const startTime = Date.now();
    let gottenPresignedUrl = false;
    let thumbnailPresignedUrl = "";
    let videoPresignedUrl = "";
    const formData = new FormData();
    formData.append("videoTitle", videoTitle);
    formData.append("videoDescription", videoDescription);
    formData.append("videoAuthor", videoAuthor);
    formData.append("videoTags", videoTags);
    formData.append("categoryId", categoryId);
    formData.append("videoId", videoId);
    formData.append("videoDuration", videoDuration);
    formData.append("videoFileSize", videoFileSize);
    formData.append("videoThumbnailFileSize", videoThumbnailFileSize);

    /*
    if (videoUpload instanceof File) {
      formData.append("videoUpload", videoUpload);
    }
    */
    if (videoUpload instanceof File) {
      formData.append("videoUploaded", "true");
      formData.append("videoUploadName", videoUpload.name);
      formData.append("videoUploadContentType", videoUpload.type);
    }

    /*

    if (videoThumbnailUpload instanceof File) {
      formData.append("videoThumbnailUpload", videoThumbnailUpload);
    }
    */
    if (videoThumbnailUpload instanceof File) {
      formData.append("videoThumbnailUploaded", "true");
      formData.append("videoThumbnailUploadName", videoThumbnailUpload.name);
      formData.append(
        "videoThumbnailUploadContentType",
        videoThumbnailUpload.type
      );
    }

    const response = await axios
      .post(`${endpointUrl}/video-library/update-video`, formData, {
        headers: {
          Authorization: `Token ${token}`,
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        if (res?.data?.code === 201) {
          gottenPresignedUrl = true;
          if (
            (res.data.thumbnail_presigned_url === "not_specified" &&
              res.data.video_presigned_url) === "not_specified"
          ) {
            setShowSavedModal(true);
            setShowOngoingUploadModal(false);
            setTimeout(() => {
              setShowSavedModal(false);
              Router.push({ pathname: "/admin-portal/video-library/videos" });
            }, 2000);
          } else {
            thumbnailPresignedUrl = res.data.thumbnail_presigned_url;
            videoPresignedUrl = res.data.video_presigned_url;
          }
        } else {
          setShowSaveFailed(true);
          setTimeout(() => {
            setShowSaveFailed(false);
          }, 3000);
        }
      })
      .catch((err) => err.message);

    console.log(response);

    if (gottenPresignedUrl) {
      if (videoPresignedUrl !== "not_specified") {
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
      if (thumbnailPresignedUrl !== "not_specified") {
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
    }
  };

  useEffect(() => {
    if (
      (videoProgress === 100 && thumbnailProgress === 100) ||
      (videoProgress === 100 && uploading) ||
      (thumbnailProgress === 100 && uploading)
    ) {
      setShowSavedModal(true);
      setShowOngoingUploadModal(false);
      setTimeout(() => {
        Router.push({ pathname: "/admin-portal/video-library/videos" });
      }, 1000);
    }
  }, [videoProgress, thumbnailProgress]);

  return (
    <div>
      <Navigation
        activeNavigationPaneItem={"video-library"}
        subNavigationPaneItems={subNavigationItems}
        subNavigationPaneActiveItem="videos"
        breadCrumbs={breadCrumbs}
        title="Video Details - Admin"
      >
        <div className="w-full h-screen bg-white200 px-4 h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)] ">
          {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
          <div className="w-full h-full ">
            <form onSubmit={handleSaveEvent}>
              <div>
                <div className="py-4 font-bold text-xl">{videoTitle}</div>
                <div className="space-y-6">
                  <div className="flex bg-white  h-auto rounded-lg">
                    <div className="w-full p-4 space-y-4">
                      <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                        Upload Video
                      </div>

                      <FileUpload
                        type="video"
                        mkv
                        mp4
                        webp
                        maximumFileSize="2GB"
                        fileSize={videoFileSize}
                        uploadedFileSize={setVideoFileSize}
                        uploadFile={setVideoUpload}
                        uploadedFileName={videoTitle}
                        fileUploadSuccess={fileUploadStatus}
                        deleteUploadFile={setShowConfirmDeleteVideo}
                        progress={videoProgress}
                        totalToUpload={""}
                        required
                        alreadyUploaded={videoAlreadyUploaded}
                        timeLeft={videoUploadTimeLeft}
                        uploading={uploading}
                      />
                    </div>
                  </div>
                  <div className="flex bg-white rounded-lg">
                    <div className="w-full p-4 space-y-4">
                      <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                        Video Content
                      </div>
                      <div className="space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                        <div className="w-full flex flex-row phone:gap-y-4 gap-x-2 phone:gap-x-0 phone:flex-col">
                          <div className="basis-full">
                            <CrestAgileInput
                              id="videoTitle"
                              textLimit={255}
                              label="Title"
                              required
                              value={videoTitle}
                              placeholder={videoTitle}
                              getInputedValue={setVideoTitle}
                              variant="text"
                              width="full"
                              height="small"
                            />
                          </div>
                          <div className="basis-full hidden">
                            <CrestAgileInput
                              id="videoDuration"
                              textLimit={255}
                              label="Duration (HH:MM:SS)"
                              value={videoDuration}
                              placeholder={videoDuration}
                              getInputedValue={setVideoDuration}
                              required
                              variant="text"
                              width="full"
                              height="small"
                            />
                          </div>
                        </div>

                        <CrestAgileInput
                          id="videoDescription"
                          textLimit={5000}
                          label="Description"
                          value={videoDescription}
                          placeholder={videoDescription}
                          getInputedValue={setVideoDescription}
                          required
                          variant="textarea"
                          width="full"
                          height="small"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex bg-white rounded-lg">
                    <div className="w-full p-4 space-y-4">
                      <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                        Video Attribute
                      </div>
                      <div className="space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                        <CrestAgileInput
                          id="videoAuthor"
                          textLimit={255}
                          label="Author"
                          value={videoAuthor}
                          placeholder={videoAuthor}
                          getInputedValue={setVideoAuthor}
                          required
                          variant="text"
                          width="full"
                          height="small"
                        />
                        <div>
                          <div className="text-neutral-800 font-medium text-base">
                            Video Thumbnail
                          </div>

                          <FileUpload
                            id="image"
                            type="image"
                            jpg
                            png
                            maximumFileSize="2GB"
                            fileSize={videoThumbnailFileSize}
                            uploadedFileSize={setVideoThumbnailFileSize}
                            uploadFile={setVideoThumbNailUpload}
                            uploadedFileName={videoThumbnailName}
                            fileUploadSuccess={thumbnailUploadStatus}
                            deleteUploadFile={deleteThumbnailVideoFile}
                            progress={videoProgress}
                            totalToUpload={""}
                            alreadyUploaded={videoAlreadyUploaded}
                            timeLeft={videoUploadTimeLeft}
                            uploading={uploading}
                            required={false}
                          />
                        </div>

                        <CrestAgileInput
                          id="videoTag"
                          textLimit={255}
                          label="Video #Tags"
                          value={videoTags}
                          placeholder={videoTags}
                          getInputedValue={setVideoTags}
                          required={false}
                          variant="text"
                          width="full"
                          height="small"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex bg-white rounded-lg">
                    <div className="w-full p-4 space-y-4">
                      <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                        Video Category
                      </div>
                      {categories.length > 0 ? (
                        <div className="space-y-0 phone:space-y-4 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                          <div className="w-full flex flex-row gap-x-4 phone:gap-x-0 phone:flex-col phone:gap-y-3">
                            <div id="categoryDropDown" className="basis-4/12">
                              <CrestAgileInput
                                id="category"
                                textLimit={255}
                                label="Category"
                                placeholder={videoCategory}
                                variant="selectBox"
                                selectOptions={categories?.map(
                                  (n: any) => n.name + "-" + n.id
                                )}
                                preSelection={videoCategory}
                                getInputedValue={setVideoCategoryId}
                                required={false}
                                height="small"
                                width="full"
                              />
                            </div>

                            <div className="basis-6/12 space-y-0 phone:space-y-3 mt-5 phone:mt-0">
                              <Button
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
                                width="33"
                                height="33"
                                viewBox="0 0 33 33"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  opacity="0.4"
                                  d="M28.6199 29.6522C28.6199 30.0256 28.3265 30.3189 27.9532 30.3189H5.04655C4.67322 30.3189 4.37988 30.0256 4.37988 29.6522C4.37988 24.1322 9.81988 19.6522 16.4999 19.6522C17.8732 19.6522 19.2066 19.8389 20.4332 20.1989C19.6466 21.1322 19.1665 22.3456 19.1665 23.6522C19.1665 24.6522 19.4465 25.5989 19.9399 26.3989C20.2065 26.8522 20.5532 27.2655 20.9532 27.6122C21.8865 28.4655 23.1265 28.9856 24.4999 28.9856C25.9932 28.9856 27.3399 28.3722 28.2999 27.3855C28.5132 28.1055 28.6199 28.8656 28.6199 29.6522Z"
                                  fill="#555555"
                                />
                                <path
                                  d="M28.4601 20.0923C27.5001 18.999 26.0734 18.319 24.5001 18.319C23.0067 18.319 21.6468 18.9323 20.6734 19.9323C19.7401 20.8923 19.1667 22.2123 19.1667 23.6523C19.1667 24.6523 19.4467 25.599 19.9401 26.399C20.2067 26.8523 20.5534 27.2656 20.9534 27.6123C21.8867 28.4656 23.1267 28.9856 24.5001 28.9856C26.4467 28.9856 28.1401 27.9456 29.0601 26.399C29.3401 25.9456 29.5534 25.4256 29.6734 24.8923C29.7801 24.4923 29.8334 24.079 29.8334 23.6523C29.8334 22.2923 29.3134 21.039 28.4601 20.0923ZM26.5001 24.6256H25.5001V25.6656C25.5001 26.2123 25.0467 26.6656 24.5001 26.6656C23.9534 26.6656 23.5001 26.2123 23.5001 25.6656V24.6256H22.5001C21.9534 24.6256 21.5001 24.1723 21.5001 23.6256C21.5001 23.0789 21.9534 22.6256 22.5001 22.6256H23.5001V21.679C23.5001 21.1323 23.9534 20.679 24.5001 20.679C25.0467 20.679 25.5001 21.1323 25.5001 21.679V22.6256H26.5001C27.0467 22.6256 27.5001 23.0789 27.5001 23.6256C27.5001 24.1723 27.0467 24.6256 26.5001 24.6256Z"
                                  fill="#555555"
                                />
                                <path
                                  d="M16.4999 16.9856C20.1818 16.9856 23.1666 14.0008 23.1666 10.3189C23.1666 6.63699 20.1818 3.65222 16.4999 3.65222C12.818 3.65222 9.83325 6.63699 9.83325 10.3189C9.83325 14.0008 12.818 16.9856 16.4999 16.9856Z"
                                  fill="#292D32"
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
                                variant="primaryPrimaryTwo500"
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
                <div className="w-full mt-6 pb-8 phone:pb-32 space-y-2 hidden phone:inline-block flex  phone:flex-col">
                  <div>
                    <button type="submit" className="w-full">
                      <Button
                        id="saveButton"
                        variant="primaryBlue500"
                        width="full"
                      >
                        <ButtonText>Save</ButtonText>
                      </Button>
                    </button>
                  </div>
                  <div>
                    <Button
                      id="cancelButton"
                      onClick={() => {
                        Router.back();
                      }}
                      variant="secondaryPrimaryTwo500"
                      width="full"
                    >
                      <ButtonText>Back</ButtonText>
                    </Button>
                  </div>
                  <div className="w-full">
                    <Button
                      id="webDeleteButton"
                      onClick={() => {
                        setShowConfirmDeleteVideo(true);
                      }}
                      variant="primaryRed500"
                      width="full"
                    >
                      <ButtonText>Delete</ButtonText>
                    </Button>
                  </div>
                </div>
                <div className="w-full mt-6  pb-8 space-y-2 visible phone:hidden flex flex-row-reverse   justify-between">
                  <div className="self-center flex flex-row-reverse gap-x-8">
                    <div>
                      <button type="submit" className="w-full">
                        <Button
                          id="webSaveButton"
                          variant="primaryBlue500"
                          width="full"
                        >
                          <ButtonText>Save</ButtonText>
                        </Button>
                      </button>
                    </div>
                    <div className="w-full">
                      <Button
                        id="webCancelButton"
                        onClick={() => {
                          Router.back();
                        }}
                        variant="secondaryPrimaryTwo500"
                        width="large"
                      >
                        <ButtonText>Back</ButtonText>
                      </Button>
                    </div>
                  </div>
                  <div className="w-full">
                    <Button
                      id="webDeleteButton"
                      onClick={() => {
                        setShowConfirmDeleteVideo(true);
                      }}
                      variant="secondaryRed500"
                      width="large"
                    >
                      <ButtonText>Delete</ButtonText>
                    </Button>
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
                      Failed to update event{" "}
                    </div>
                  </div>
                </Modal>
              ) : null}
            </div>
          </div>
          {showCreateCategoryModal ? (
            <Backdrop>
              <NewModal
                modalHeading="Create Category"
                showModal={showCreateCategoryModal}
                setShowModal={setShowCreateCategoryModal}
              >
                <div className="w-full phone:w-full space-y-6">
                  <div className="space-y-8 p-6 w-5/6 phone:w-full">
                    <CrestAgileInput
                      textLimit={255}
                      label="Category Name"
                      placeholder="Enter name of category"
                      value={videoCategory}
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
                          videoCategory === ""
                            ? "pointer-events-none opacity-60"
                            : ""
                        }
                      >
                        <Button
                          width="full"
                          variant="primaryBlue500"
                          onClick={() => {
                            if (token !== undefined && token !== "") {
                              createCategory(token, videoCategory).then(
                                (response: any) => {
                                  if (response?.data?.code === 201) {
                                    setShowCreateCategoryModal(false);
                                    setShowSavedModal(true);
                                    setTimeout(() => {
                                      setShowSavedModal(false);
                                      Router.reload();
                                    }, 2000);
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
                          <ButtonText>Save</ButtonText>
                        </Button>
                      </div>
                      <div>
                        <Button
                          width="full"
                          variant="secondaryPrimaryTwo500"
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
            </Backdrop>
          ) : (
            ""
          )}

          {/*
          <Modal
            isOpen={showCreateCategoryModal}
            onClose={() => {
              setShowCreateCategoryModal(false);
            }}
          >
            <div className="w-[350px] p-4 space-y-4">
              <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                Add new category
              </div>
              <div className="space-y-8 pb-6 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                <CrestAgileInput
                  textLimit={255}
                  label="Name"
                  placeholder="Enter name of category"
                  getInputedValue={setVideoTitle}
                  variant="text"
                  width="full"
                  height="small"
                />

                <Button
                  width="full"
                  variant="primaryPrimaryTwo500"
                  onClick={() => {}}
                >
                  <ButtonText>Save</ButtonText>
                </Button>
              </div>
            </div>
          </Modal>
          */}
          {showDeleteModal ? (
            <ProcessSuccessfulModal
              closeModal={() => {
                setShowDeleteModal(false);
              }}
              action="Deleted"
            />
          ) : null}
          {/* Confirm the delete of video file */}
          <Modal
            isOpen={showConfirmDeleteVideo}
            onClose={() => {
              setShowConfirmDeleteVideo(false);
            }}
          >
            <div className="w-full phone:w-[350px] text-center">
              <div className="space-y-12 px-4">
                <div className="w-full flex place-content-center ">
                  <div className="mt-8">
                    <Delete usage="Modal" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-xl font-medium">
                    Are you sure you want to delete this video file?
                  </div>
                  <div>
                    This video will no longer have a video file attached to it.
                  </div>
                </div>

                <div className="w-full flex gap-x-2 place-content-center">
                  <div>
                    <Button
                      variant="secondaryBlue500"
                      onClick={() => {
                        setShowConfirmDeleteVideo(false);
                      }}
                    >
                      <ButtonText>No, Cancel</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="primaryRed500"
                      onClick={() => {
                        if (videoId) {
                          deleteVideo(token, videoId).then((response: any) => {
                            if (response?.data?.code === 200) {
                              setShowConfirmDeleteVideo(false);
                              setShowDeleteModal(true);
                              setTimeout(() => {
                                setShowDeleteModal(true);
                                setShowDeleteModal(false);
                              }, 1000);
                              setTimeout(() => {
                                Router.push({
                                  pathname:
                                    "/admin-portal/video-library/videos",
                                });
                              }, 1100);
                            }
                          });
                        }
                      }}
                    >
                      <ButtonText>Yes, Delete</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
          {/* Confirm the delete of video thumbnail file */}
          <Modal
            isOpen={showConfirmDeleteVideoThumbNail}
            onClose={() => {
              setShowConfirmDeleteVideoThumbNail(false);
            }}
          >
            <div className="w-full phone:w-[350px] text-center">
              <div className="space-y-12 px-4">
                <div className="w-full flex place-content-center ">
                  <div className="mt-8">
                    <Delete usage="Modal" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-xl font-medium">
                    Are you sure you want to delete this video thumbnail?
                  </div>
                  <div>
                    This video will have a default thumbnail afterwards.
                  </div>
                </div>

                <div className="w-full flex gap-x-2 place-content-center">
                  <div>
                    <Button
                      variant="secondaryBlue500"
                      onClick={() => {
                        setShowConfirmDeleteVideoThumbNail(false);
                      }}
                    >
                      <ButtonText>No, Cancel</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="primaryRed500"
                      onClick={() => {
                        if (videoId) {
                          removeVideoThumbnailFile(token, videoId).then(
                            (response: any) => {
                              if (response?.data?.code === 200) {
                                setShowConfirmDeleteVideoThumbNail(false);
                                setShowDeleteModal(true);
                                setTimeout(() => {
                                  setShowDeleteModal(true);
                                  setShowDeleteModal(false);
                                }, 1000);
                                setTimeout(() => {
                                  Router.reload();
                                }, 1100);
                              }
                            }
                          );
                        }
                      }}
                    >
                      <ButtonText>Yes, Delete</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
          {showOngoingUploadModal ? (
            <Modal
              isOpen={showOngoingUploadModal}
              onClose={() => {
                setShowOngoingUploadModal(false);
              }}
            >
              <div className="py-8 space-y-12">
                <div className="w-full flex place-content-center">
                  <Image src={Loading} width={106} height={106} />
                </div>
                <div className="space-y-6">
                  <div>
                    {videoUpload instanceof File ? (
                      <SelectedFile
                        uploading={uploading}
                        progress={videoProgress}
                        timeLeft={videoUploadTimeLeft}
                        showCancelButton={false}
                        showTitle={false}
                        fileName={videoUpload.name}
                        handleDelete={() => {}}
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
                  <div>
                    {videoThumbnailUpload instanceof File ? (
                      <SelectedFile
                        uploading={uploading}
                        progress={thumbnailProgress}
                        timeLeft={thumbnailUploadTimeLeft}
                        showCancelButton={false}
                        showTitle={false}
                        fileName={videoThumbnailUpload.name}
                        type={videoThumbnailUpload.type}
                        alreadyUploaded={thuumbnailAlreadyUploaded}
                        totalToUpload={""}
                        fileSize={processFileSize(videoThumbnailUpload.size)}
                        handleClick={() => {}}
                        handleFileChange={() => {}}
                        handleDelete={() => {}}
                      />
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="w-full border border-dashed" />
                  {!(videoUpload instanceof File) &&
                  !(videoThumbnailUpload instanceof File) ? (
                    <div className="w-full">Video is being Saved...</div>
                  ) : (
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
                  )}
                </div>
              </div>
            </Modal>
          ) : (
            ""
          )}
        </div>
      </Navigation>
    </div>
  );
}

export default VideoDetails;
