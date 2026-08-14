import { useState, useRef } from "react";
import { processFileSize } from "src/services/utilities/processFileSize";
import { FileUploadProps } from "./FileUpload.types";
import UploadIcon from "../../atoms/Icons/UploadIcon";
import SelectedFile from "../SelectedFile";

function FileUpload(props: FileUploadProps): JSX.Element {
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
    // setUploadedFileName,
    totalToUpload,
    deleteUploadFile,
    alreadyUploaded,
    uploadedFileSize,
    uploading = false,
    uploadFile,
  } = props;
  const [selectedFile, setSelectedFile] = useState<any>();
  const [showSelectedFileError, setShowSelectedFileError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    // Trigger the hidden file input
    fileInputRef?.current?.click();
  };

  const handleFileChange = (event: any) => {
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
                  selectedFile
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
          <div className="mt-12">
            {selectedFile ? (
              <SelectedFile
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
        </div>
      ) : (
        <div>
          <div>
            <div
              className={
                selectedFile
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
          {selectedFile ? (
            <SelectedFile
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
            <SelectedFile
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

export default FileUpload;
