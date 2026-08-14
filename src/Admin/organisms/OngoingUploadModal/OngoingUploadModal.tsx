import Image from "next/image";
import Loading from "public/images/loading.gif";
import Modal from "src/Candidate/molecules/Modal";
import { OngoingUploadModalProps } from "./OngoingUploadModal.types";
import SelectedFile from "../SelectedFile";

function OngoingUploadModal(props: OngoingUploadModalProps): JSX.Element {
  const { showModal = false, closeModal, uploads } = props;

  return (
    <div className="">
      <Modal
        isOpen={showModal}
        onClose={() => {
          closeModal(true);
        }}
      >
        <div className="py-8 space-y-12">
          <div className="w-full flex place-content-center">
            <Image src={Loading} width={106} height={106} alt="loading" />
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              {uploads.map((upload: any) => (
                <div>
                  {upload.Progress < 1 ? (
                    <SelectedFile
                      uploading={upload.uploading}
                      progress={upload.Progress}
                      timeLeft={upload.TimeLeft}
                      showCancelButton={upload.showCancleButton}
                      showTitle={upload.showTitle}
                      fileName={upload.name}
                      type={upload.type}
                      alreadyUploaded={upload.AlreadyUploaded}
                      totalToUpload={upload.totalToUpload}
                      fileSize={upload.size}
                      handleClick={() => {}}
                      handleFileChange={() => {}}
                      handleDelete={() => {}}
                    />
                  ) : (
                    <div>Your upload will begin shortly...</div>
                  )}
                </div>
              ))}
            </div>

            <div className="w-full border border-dashed" />
            <div className="text-black600">
              <div className="font-medium text-lg">
                While the downloading is ongoing...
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
                        window.open("/admin-portal/video-library", "_blank");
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
                    Note that your uploads will continue, we will notify you
                    once uploads are complete.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default OngoingUploadModal;
