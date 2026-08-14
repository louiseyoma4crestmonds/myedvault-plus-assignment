import { useState, useRef, useEffect } from "react";
import Image from "next/future/image";
// import RoundedTick from "src/SharedComponents/atoms/RoundedTick";
import ButtonText from "src/Candidate/atoms/Icons/ButtonText";
import videoUploadImage from "public/images/video-upload-thumbnail.png";
import imageUploadImage from "public/images/picture-upload-thumbnail.png";
import Button from "@/admin/atoms/Button";
import UploadIcon from "../../atoms/Icons/UploadIcon";
import { FileUploadCourseLibraryProps } from "./CourseManagementFileUploader.types";
import styles from "./CourseManagementFileUploader.module.css";
// import SelectedFile from "../SelectedFile";
// import { processFileSize } from "src/services/utilities/processFileSize";

function FileUpload(props: FileUploadCourseLibraryProps): JSX.Element {
  const {
    mode,
    type,
    mp4,
    mkv,
    webp,
    png,
    jpg,
    maximumFileSize,
    fileUploadSuccess = undefined,
    uploadedFileName = undefined,
    deleteUploadFile,
    uploadFile,
    taskIdUpload,
    taskIdReplace,
    updateDiscardChanges,

    progress,
    videoAlreadyUploaded,
    timeLeft,
    uploading,
    setImage,
    viewImage,
  } = props;

  console.log(
    "KKKKKKK",
    uploadedFileName,
    progress,
    videoAlreadyUploaded,
    timeLeft,
    uploading
  );

  const [selectedFile, setSelectedFile] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileMainSize, setFileMainSize] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isVideo, setIsVideo] = useState(true);

  const handleClick = () => {
    fileInputRef?.current?.click();
  };

  const isImageFile = (event: any) => {
    if (event.target.files[0] !== undefined) {
      let state = false;
      const extension = event.target.files[0]?.type.split("/")[1];
      console.log("extension", extension);
      if (
        extension.toLowerCase() === "jpeg" ||
        extension.toLowerCase() === "png" ||
        extension.toLowerCase() === "jpg"
      ) {
        state = true;
      } else {
        state = false;
      }
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);

      return state;
    }
  };
  const isPDFFile = (event: any) => {
    if (event.target.files[0] !== undefined) {
      let state = false;
      const extension = event.target.files[0]?.type.split("/")[1];
      console.log("extension", extension);
      if (extension === "pdf" || extension === "PDF") {
        state = true;
      } else {
        state = false;
      }

      return state;
    }
  };

  const isVideoFile = (event: any) => {
    if (event.target.files[0] !== undefined) {
      let state = false;
      const extension = event.target.files[0]?.type.split("/")[1];
      console.log("extension", extension);
      if (
        extension === "mp4" ||
        extension === "mpeg" ||
        extension === "mkv" ||
        extension === "webp"
      ) {
        state = true;
      } else {
        state = false;
      }

      return state;
    }
  };

  const isImageAPDFFile = (event: any) => {
    if (event.target.files[0] !== undefined) {
      let state = false;
      const extension = event.target.files[0]?.type.split("/")[1];
      if (
        extension === "mp4" ||
        extension === "mpeg" ||
        extension === "mkv" ||
        extension === "webp" ||
        extension === "pdf" ||
        extension === "PDF"
      ) {
        state = true;
      } else {
        state = false;
      }

      return state;
    }
  };

  const bytesForHuman = (bytes1: number) => {
    let bytes = bytes1;
    const units = ["B", "KB", "MB", "GB", "TB", "PB"];

    let i = 0;
    for (i; bytes > 1024; i += 1) {
      bytes /= 1024;
    }
    return bytes.toFixed(1) + " " + units[i];
  };

  const handleFileChange = (event: any) => {
    console.log("kllll");
    if (type === "video" && isVideoFile(event) !== true) {
      setErrorMessage("Sorry only Video file is accepted");
      uploadFile(undefined);
      setSelectedFile(null);
    } else if (type === "image" && isImageFile(event) !== true) {
      setErrorMessage("Sorry only Image file is accepted");
      uploadFile(undefined);
      setSelectedFile(null);
    } else if (type === "pdf" && isPDFFile(event) !== true) {
      setErrorMessage("Sorry only Pdf file is accepted");
      uploadFile(undefined);
      setSelectedFile(null);
    } else if (type === "videoAndPdf" && isImageAPDFFile(event) !== true) {
      console.log("HHHHHHHHHHH");
      setErrorMessage("Sorry only Video and Pdf files are accepted");
      uploadFile(undefined);
      setSelectedFile(null);
    } else {
      setErrorMessage("");
      setSelectedFile(event.target.files[0]);
      uploadFile(event.target.files[0]);
      setFileMainSize(bytesForHuman(Number(event.target.files[0].size)));
      setIsVideo(event.target.files[0].type.includes("video"));
      localStorage.setItem("fileSelected", "file");
      if (updateDiscardChanges) {
        updateDiscardChanges("");
      }
    }
  };

  // console.log("ddd", fileUploadSuccess);

  const [isMobile, setIsMobile] = useState(false);
  function handleWindowSizeChange() {
    setIsMobile(window.innerWidth <= 768);
  }

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
    if (uploadedFileName !== undefined) {
      setFileMainSize(bytesForHuman(Number(uploadedFileName.size)));
      setIsVideo(uploadedFileName.type.includes("video"));
    }
    window.addEventListener("resize", handleWindowSizeChange);
    return () => {
      window.removeEventListener("resize", handleWindowSizeChange);
    };
  }, []);

  return (
    <div className={styles.frame}>
      <div className="text-base font-medium text-white900 ">
        {type === "image" && "Cover Image"}
        {/* {type === "" ? "" : "Upload"}{" "} */}
        {type === "videoAndPdf" ? "Video or Pdf" : ""}
        <span className="text-red-500 text-sm">{`   ${errorMessage}`}</span>
      </div>
      {fileUploadSuccess === true ? (
        <div className="w-full border border-2 border-black900 border-dashed rounded-lg p-4 font-medium text-sm space-y-2">
          <div>
            <div className="flex justify-between gap-x-2 phone:flex-col">
              <div className="flex gap-x-2 basis-full ">
                <div className="w-16 h-16">
                  <Image
                    src={png || jpg ? imageUploadImage : videoUploadImage}
                    // src={videoUploadImage}
                    height={64}
                    width={64}
                    alt="video"
                  />
                </div>
                <div>
                  <div className="overflow-x-hidden">
                    {uploadedFileName.name?.split("uploads/")[1]}
                  </div>
                  <div className="text-base text-black500">89mb</div>
                </div>
              </div>
              <div className="basis-5/12 flex gap-x-2 ">
                <div className="basis-3/12">
                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      style={{ display: "none" }} // Hide the default input
                    />
                    <label
                      htmlFor="file-input"
                      className="w-full border border-primaryTwo500 text-primaryTwo500 bg-white text-sm rounded py-3 px-4 flex gap-x-2 place-content-center"
                    >
                      <div
                        tabIndex={0}
                        role="button"
                        onKeyDown={handleClick}
                        onClick={handleClick}
                        className="w-full flex flex-row-reverse gap-x-1  place-content-center"
                      >
                        <div className="">
                          {mode === "Edit" && selectedFile === null
                            ? uploadedFileName
                            : selectedFile
                            ? selectedFile.name
                            : "Replace"}
                        </div>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6.0733 3.38676C6.6533 3.21343 7.2933 3.1001 7.99997 3.1001C11.1933 3.1001 13.78 5.68676 13.78 8.8801C13.78 12.0734 11.1933 14.6601 7.99997 14.6601C4.80664 14.6601 2.21997 12.0734 2.21997 8.8801C2.21997 7.69343 2.57997 6.58676 3.1933 5.66676"
                            stroke="#663AC9"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.24658 3.54659L7.17325 1.33325"
                            stroke="#663AC9"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5.24658 3.54663L7.49325 5.18663"
                            stroke="#663AC9"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </label>
                  </div>
                </div>
                <div className="basis-2/12">
                  <Button
                    width="full"
                    variant="secondaryRed500"
                    onClick={() => {
                      deleteUploadFile(true);
                    }}
                  >
                    <ButtonText>Delete</ButtonText>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : fileUploadSuccess === false ? (
        uploadedFileName === undefined ? (
          <div
            className="flex place-content-center bg-white100 h-auto w-full text-center  border-dashed border-2 border-[#dedede] rounded "
            onClick={() => {
              if (type === "image") {
                handleClick();
              }
            }}
            tabIndex={0}
            onKeyDown={() => {}}
            role="button"
          >
            <div className="self-center space-y-2 p-2">
              <div className="w-full flex place-content-center">
                <div className="self-center">
                  <UploadIcon />
                </div>
              </div>
              <div className="text-black500">
                <div className="font-bold">Click to upload file</div>
                <div className="text-sm">
                  ({mp4 ? "MP4," : ""}
                  {mkv ? "MKV," : ""}
                  {webp ? "WEB," : ""}
                  {/* {png ? "PNG," : ""} {jpg ? "JPG," : ""} */})
                  <span className="font-bold text-xs">
                    Max. File Size: {maximumFileSize}
                  </span>
                </div>
              </div>
              <div className="w-full flex place-content-center self-center">
                <div className="w-[244px]">
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                    id={taskIdUpload}
                  />

                  {(type === "video" ||
                    type === "videoAndPdf" ||
                    type === "pdf") && (
                    <div
                      tabIndex={0}
                      role="button"
                      onKeyDown={handleClick}
                      onClick={handleClick}
                      className="w-full h-[40px] px-8 flex flex-row-reverse text-sm gap-x-1 place-content-center bg-[#4856DD] rounded-lg py-3 px-2"
                    >
                      <div className="self-center text-white">Browse File</div>
                      <div className="self-center">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 17 17"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M7.83334 13.8334C11.1471 13.8334 13.8333 11.1471 13.8333 7.83337C13.8333 4.51967 11.1471 1.83337 7.83334 1.83337C4.51963 1.83337 1.83334 4.51967 1.83334 7.83337C1.83334 11.1471 4.51963 13.8334 7.83334 13.8334Z"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M13.12 14.2932C13.4733 15.3599 14.28 15.4666 14.9 14.5332C15.4666 13.6799 15.0933 12.9799 14.0666 12.9799C13.3066 12.9732 12.88 13.5666 13.12 14.2932Z"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={` bg-neutral-50 rounded-lg border-dashed border-2 border-[#dedede] flex justify-between phone:justify-start phone:flex-col px-8 phone:px-4 items-center gap-2.5 inline-flex ${"w-full"} phone:w-full 
                 h-auto py-6   visible
                  }  `}
          >
            <div className=" flex w-full relative">
              {isVideo === true ? (
                <div className="">
                  <svg
                    width="42"
                    height="36"
                    viewBox="0 0 42 42"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10.5 0C9.05625 0 7.875 1.18125 7.875 2.625V39.375C7.875 40.8187 9.05625 42 10.5 42H36.75C38.1938 42 39.375 40.8187 39.375 39.375V10.5L28.875 0H10.5Z"
                      fill="#E2E5E7"
                    />
                    <path
                      d="M31.5 10.5H39.375L28.875 0V7.875C28.875 9.31875 30.0562 10.5 31.5 10.5Z"
                      fill="#B0B7BD"
                    />
                    <path
                      d="M39.375 18.375L31.5 10.5H39.375V18.375Z"
                      fill="#CAD1D8"
                    />
                    <rect
                      x="2.64258"
                      y="19.7095"
                      width="31.4667"
                      height="15.7067"
                      rx="1.33333"
                      fill="#FC4409"
                    />
                    <path
                      d="M7.89897 30.8972C7.38447 30.8972 6.93158 30.558 6.78692 30.0642L5.30086 24.9921C5.17198 24.5522 5.50181 24.1119 5.96019 24.1119C6.27438 24.1119 6.54854 24.325 6.62602 24.6295L7.42297 27.7612L7.86993 29.7149C7.87327 29.7295 7.88626 29.7399 7.90124 29.7399C7.91628 29.7399 7.92931 29.7295 7.93259 29.7148L8.3703 27.7612L9.1714 24.6289C9.24921 24.3247 9.5233 24.1119 9.83733 24.1119C10.2959 24.1119 10.6259 24.5524 10.497 24.9925L9.01102 30.0642C8.86636 30.558 8.41347 30.8972 7.89897 30.8972Z"
                      fill="white"
                    />
                    <path
                      d="M12.3944 30.8972C12.0284 30.8972 11.7317 30.6005 11.7317 30.2346V24.7746C11.7317 24.4086 12.0284 24.1119 12.3944 24.1119C12.7603 24.1119 13.057 24.4086 13.057 24.7746V30.2346C13.057 30.6005 12.7603 30.8972 12.3944 30.8972Z"
                      fill="white"
                    />
                    <path
                      d="M15.658 30.8972V29.6792H16.568C17.0005 29.6792 17.3691 29.6046 17.674 29.4552C17.982 29.3028 18.2169 29.0632 18.3787 28.7366C18.5405 28.4099 18.6214 27.9821 18.6214 27.4532C18.6214 26.9181 18.5405 26.4935 18.3787 26.1792C18.22 25.865 17.9883 25.641 17.6834 25.5072C17.3785 25.3703 17.0051 25.3019 16.5634 25.3019H15.6207V24.1119H16.6987C17.3738 24.1119 17.9556 24.2348 18.444 24.4806C18.9356 24.7263 19.3136 25.095 19.578 25.5866C19.8456 26.0781 19.9794 26.6957 19.9794 27.4392C19.9794 28.1797 19.8409 28.8066 19.564 29.3199C19.2871 29.8332 18.9045 30.2252 18.416 30.4959C17.9276 30.7635 17.3645 30.8972 16.7267 30.8972H15.658ZM14.6034 30.8972V24.1119H15.9147V30.8972H14.6034Z"
                      fill="white"
                    />
                    <path
                      d="M21.152 30.8972V24.1119H24.6987C25.0286 24.1119 25.296 24.3793 25.296 24.7092C25.296 25.0391 25.0286 25.3066 24.6987 25.3066H21.9827L22.44 24.8866V27.1172L21.9827 26.8139H24.414C24.7413 26.8139 25.0067 27.0792 25.0067 27.4066C25.0067 27.7339 24.7413 27.9992 24.414 27.9992H22.0947L22.44 27.6772V30.1179L21.9827 29.6932H24.7593C25.0918 29.6932 25.3613 29.9628 25.3613 30.2952C25.3613 30.6277 25.0918 30.8972 24.7593 30.8972H21.152Z"
                      fill="white"
                    />
                    <path
                      d="M29.2822 31.0372C28.7222 31.0372 28.2136 30.9003 27.7562 30.6266C27.2989 30.3528 26.9349 29.9499 26.6642 29.4179C26.3936 28.8859 26.2582 28.2341 26.2582 27.4626C26.2582 26.7159 26.3873 26.0828 26.6456 25.5632C26.9069 25.0437 27.2647 24.6501 27.7189 24.3826C28.1731 24.1119 28.6958 23.9766 29.2869 23.9766C29.8656 23.9766 30.382 24.1119 30.8362 24.3826C31.2936 24.6501 31.6544 25.0437 31.9189 25.5632C32.1864 26.0828 32.3202 26.7159 32.3202 27.4626C32.3202 28.2341 32.188 28.8859 31.9236 29.4179C31.6591 29.9499 31.2982 30.3528 30.8409 30.6266C30.3867 30.9003 29.8671 31.0372 29.2822 31.0372ZM29.2822 29.8379C29.612 29.8379 29.9044 29.7539 30.1596 29.5859C30.4147 29.4148 30.6153 29.155 30.7616 28.8066C30.9109 28.4581 30.9856 28.0148 30.9856 27.4766C30.9856 26.9632 30.9124 26.537 30.7662 26.1979C30.62 25.8557 30.4178 25.6006 30.1596 25.4326C29.9044 25.2615 29.6136 25.1759 29.2869 25.1759C28.9758 25.1759 28.6911 25.2615 28.4329 25.4326C28.1778 25.6006 27.974 25.8557 27.8216 26.1979C27.6691 26.537 27.5929 26.9632 27.5929 27.4766C27.5929 27.881 27.6364 28.2326 27.7236 28.5312C27.8138 28.8268 27.9351 29.0726 28.0876 29.2686C28.2431 29.4615 28.422 29.6046 28.6242 29.6979C28.8296 29.7912 29.0489 29.8379 29.2822 29.8379Z"
                      fill="white"
                    />
                    <path
                      d="M32.8125 35.4375H7.875V36.75H32.8125C33.5344 36.75 34.125 36.1594 34.125 35.4375V34.125C34.125 34.8469 33.5344 35.4375 32.8125 35.4375Z"
                      fill="#CAD1D8"
                    />
                  </svg>
                </div>
              ) : (
                <div className="w-16 h-16">
                  <img
                    src="/icons/image-cropper/PictureIcon.svg"
                    width="100%"
                    height="100%"
                    alt="picture22"
                  />
                </div>
              )}

              {/* {uploadedFileName.name === undefined
                ? ""
                : !(
                  type==="pdf"
                    // uploadedFileName.name.split(".")[
                    //   uploadedFileName.name.split(".").length - 1
                    // ] === "pdf" ||
                    // uploadedFileName.name.split(".")[
                    //   uploadedFileName.type.split("/")[1]
                    // ] === "PDF"
                  ) && (
                    <img
                      src="/icons/Play.svg"
                      className="w-8 h-8 phone:w-6 phone:h-6 absolute ml-4 top-4 phone:left-3 phone:top-3 "
                      alt=""
                    />
                  )} */}

              <div className="h-[58px] ml-4 flex-col justify-start items-start ">
                <div className={styles.titleWidth}>
                  {selectedFile !== null
                    ? selectedFile.name
                    : uploadedFileName?.name === undefined
                    ? ""
                    : uploadedFileName.name.length < 20
                    ? `${uploadedFileName.name}`
                    : `${uploadedFileName.name.slice(0, 20)}...${
                        uploadedFileName.type.split("/")[1]
                      }`}
                </div>
                <div className="text-[#7b7b7b] text-base font-normal ">
                  {fileMainSize}
                </div>
              </div>
            </div>

            <div className="h-16 phone:w-full flex items-center gap-x-4">
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
                id={taskIdReplace}
              />

              <Button
                variant="zoomBtn"
                width={isMobile ? "full" : "normal"}
                onClick={viewImage}
              >
                <div className="flex items-center justify-center gap-x-2 px-2">
                  <img
                    src="/icons/image-cropper/eye.svg"
                    width={16}
                    height={16}
                    alt="view"
                  />

                  <div className="w-full self-center">
                    <span className="text-[#262626]">View</span>
                  </div>
                </div>
              </Button>

              <div className="h-[32px] border-[1px] border-[#9D9D9D]" />

              <Button
                variant="secondaryPrimaryTwo500"
                width={isMobile ? "full" : "normal"}
                onClick={handleClick}
              >
                <div className="flex place-content-center gap-x-2 px-2">
                  <div className="w-full self-center text-blue500">
                    <span className="text-[#4856DD]">Replace</span>
                  </div>
                  <img
                    src="/icons/image-cropper/rotate-left.svg"
                    width={16}
                    height={16}
                    alt="view"
                  />
                </div>
              </Button>
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}

export default FileUpload;
