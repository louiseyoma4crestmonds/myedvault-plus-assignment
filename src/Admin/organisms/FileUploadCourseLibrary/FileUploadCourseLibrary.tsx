import { useState, useRef } from "react";
import { processFileSize } from "src/services/utilities/processFileSize";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import { FileUploadProps } from "./FileUploadCourseLibrary.types";
import UploadIcon from "../../atoms/Icons/UploadIcon";
// import SelectedFile from "../SelectedFile";
import SelectedFile2 from "../SelectedFile2";

GlobalWorkerOptions.workerSrc = "/pdf.worker.min.js";

function FileUploadCourseLibrary(props: FileUploadProps): JSX.Element {
  const {
    id,
    type,
    mp4,
    mkv,
    webp,
    png,
    jpg,
    pdf,
    progress,
    required = false,
    timeLeft,
    maximumFileSize,
    fileSize,
    uploadedFileName = undefined,
    totalToUpload,
    deleteUploadFile,
    alreadyUploaded,
    uploadedFileSize,
    uploading = false,
    uploadFile,
    fileUploaded,
    updateDiscardChanges,
    mode,
    setUploadedFileName,
    setContentDuration,
  } = props;

  console.log(mode);
  const [selectedFile, setSelectedFile] = useState<any>(
    fileUploaded !== undefined ? fileUploaded : ""
  );
  const [showSelectedFileError, setShowSelectedFileError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  console.log("FILE", fileUploaded);

  const handleClick = () => {
    // Trigger the hidden file input
    fileInputRef?.current?.click();
  };

  function formatDuration(seconds: number) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  }

  const handleFileChange = async (event: any) => {
    if (type === "video") {
      if (event.target.files[0].type.includes(type)) {
        setSelectedFile(event.target.files[0]);
        uploadFile(event.target.files[0]);
        uploadedFileSize(processFileSize(event?.target?.files[0]?.size));
      } else {
        setShowSelectedFileError(true);
        setTimeout(() => {
          setShowSelectedFileError(false);
        }, 2000);
      }
    }
    if (type === "videoAndPdf") {
      if (
        event.target.files[0].type.includes("pdf") ||
        event.target.files[0].type.includes("video")
      ) {
        if (event.target.files[0].type.includes("video")) {
          const file = event.target.files[0];
          // const file = event.target.files?.[0];
          if (!file) return;
          const video = document.createElement("video");
          video.preload = "metadata";

          video.onloadedmetadata = () => {
            URL.revokeObjectURL(video.src);

            localStorage.setItem(
              "currentDuration",
              formatDuration(video.duration)
            );
            setContentDuration(formatDuration(video.duration));

            //   console.log("Duration testing........:", formatDuration(video.duration));
            // setDuration(video.duration);
          };

          video.src = URL.createObjectURL(file);
        } else {
          const file = event.target.files[0];
          console.log("FILE TYEP.....", file.type);
          if (!file) return;
          // Ensure it's a PDF
          if (file.type !== "application/pdf") {
            alert("Please select a PDF file.");
            return;
          }

          try {
            const arrayBuffer = await file.arrayBuffer();

            const pdfDoc = await getDocument({
              data: arrayBuffer,
            }).promise;

            console.log("PDF Total Pages..........:", pdfDoc.numPages);
            localStorage.setItem(
              "currentDuration",
              formatDuration(Number(pdfDoc.numPages) * 60)
            );
            setContentDuration(formatDuration(Number(pdfDoc.numPages) * 60));

            // You can use it however you want
            // const totalPages = pdf.numPages;
          } catch (error) {
            console.error("Unable to read PDF:", error);
          }
        }

        setSelectedFile(event.target.files[0]);
        uploadFile(event.target.files[0]);
        uploadedFileSize(processFileSize(event?.target?.files[0]?.size));

        if (setUploadedFileName) {
          setUploadedFileName(event?.target?.files[0]?.name);
        }
        localStorage.setItem("fileSelected", "file");
        if (updateDiscardChanges) {
          updateDiscardChanges("");
        }
      } else {
        setShowSelectedFileError(true);
        setTimeout(() => {
          setShowSelectedFileError(false);
        }, 2000);
      }
    }
    if (type === "image") {
      if (event.target.files[0].type.includes(type)) {
        setSelectedFile(event.target.files[0]);
        uploadFile(event.target.files[0]);
        uploadedFileSize(processFileSize(event?.target?.files[0]?.size));
      } else {
        setShowSelectedFileError(true);
        setTimeout(() => {
          setShowSelectedFileError(false);
        }, 2000);
      }
    }
  };

  return (
    <div className="w-5/6 phone:w-full">
      {uploadedFileName === "undefined" ? (
        <div>
          <div className="flex place-content-center bg-white100 h-auto w-full text-center border border-black800 border-dashed rounded ">
            <div className="self-center space-y-4 py-4">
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
                  {png ? "PNG," : ""}
                  {jpg ? "JPG," : ""}
                  {pdf ? "PDF," : ""})
                  <span className="font-bold text-xs">
                    {` `} Max. File Size: {maximumFileSize}
                  </span>
                </div>
              </div>

              <div
                className={
                  fileUploaded !== undefined
                    ? "pointer-events-none opacity-40"
                    : "w-full flex place-content-center self-center"
                }
              >
                <div className="w-[244px]">
                  <input
                    id={id}
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />

                  <div
                    tabIndex={0}
                    role="button"
                    onKeyDown={handleClick}
                    onClick={handleClick}
                    className="w-full h-[40px] px-8 flex flex-row-reverse text-sm gap-x-1 place-content-center bg-blue500 rounded-lg py-3 px-2"
                  >
                    <div className="self-center text-white">Browse</div>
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
                </div>
              </div>
              {showSelectedFileError && (
                <div className="text-red500">Selected file not supported</div>
              )}
            </div>
          </div>
          {fileUploaded !== undefined && (
            <div className="mt-12">
              {selectedFile ? (
                <SelectedFile2
                  uploading={uploading}
                  showCancelButton={false}
                  showTitle
                  required
                  handleDelete={() => {}}
                  fileName={selectedFile.name}
                  type={selectedFile.type}
                  fileSize={processFileSize(selectedFile.size)}
                  timeLeft={timeLeft}
                  handleClick={handleClick}
                  progress={progress}
                  totalToUpload={totalToUpload}
                  alreadyUploaded={alreadyUploaded}
                  handleFileChange={handleFileChange}
                />
              ) : (
                ""
              )}
            </div>
          )}
        </div>
      ) : (
        <div>
          <div>
            <div
              className={
                fileUploaded === undefined
                  ? "pointer-events-none opacity-40"
                  : "w-full flex place-content-center self-center"
              }
            >
              <div className="w-[244px]">
                <input
                  id={id}
                  type="file"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                />
              </div>
            </div>
          </div>
          {fileUploaded !== undefined ? (
            <SelectedFile2
              uploading={uploading}
              showCancelButton={false}
              showTitle
              fileName={selectedFile.name}
              type={selectedFile.type}
              fileSize={processFileSize(selectedFile.size)}
              timeLeft={timeLeft}
              handleDelete={() => {
                deleteUploadFile(true);
              }}
              handleClick={handleClick}
              progress={progress}
              totalToUpload={totalToUpload}
              alreadyUploaded={alreadyUploaded}
              handleFileChange={handleFileChange}
            />
          ) : (
            <SelectedFile2
              uploading={uploading}
              showCancelButton={false}
              showTitle={false}
              fileName={uploadedFileName || ""}
              handleDelete={() => {
                deleteUploadFile(true);
              }}
              type={type}
              required={required}
              fileSize={fileSize}
              timeLeft={timeLeft}
              handleClick={handleClick}
              progress={progress}
              totalToUpload={totalToUpload}
              alreadyUploaded={alreadyUploaded}
              handleFileChange={handleFileChange}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default FileUploadCourseLibrary;
