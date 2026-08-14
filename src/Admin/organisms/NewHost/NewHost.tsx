import { useState, useEffect } from "react";
import { endpointUrl } from "src/services/connection";
import axios from "axios";
import Image from "next/image";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import { processFileSize } from "src/services/utilities/processFileSize";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import Router from "next/router";
import { getSessionDetails } from "src/pages/api/user";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Loading from "public/images/loading.gif";
import NewModal from "@/sharedComponents/molecules/NewModal/NewModal";
import Modal from "@/sharedComponents/molecules/Modal";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import { NewHostProps } from "./NewHost.types";

import FileUpload from "../FileUpload";
import CrestAgileInput from "../../atoms/CrestAgileInput";
import Button from "../../atoms/Button";
import SelectedFile from "../SelectedFile";

function NewHost(props: NewHostProps): JSX.Element {
  const [token, setToken] = useState<string>("");
  // const [showLoading, setShowLoading] = useState<boolean>(false);
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  // const [saveAndAddAnother, setSaveAndAddAnother] = useState<boolean>(false);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);
  const [showTrialAccountUpgradeModal, setShowTrialAccountUpgradeModal] =
    useState<boolean>(false);

  useEffect(() => {
    if (token === "") {
      getSessionDetails().then((response: any) => {
        setToken(response?.user.user.token.token.userData.data[0].token);
      });
    }
  });
  const { name, role, bio, show, created } = props;
  const [hostName, setHostName] = useState<string>(name || "");
  const [hostRole, setHostRole] = useState<string>(role || "");
  const [hostBiography, setHostBiography] = useState<string>(bio || "");
  const [hostPhoto, setHostPhoto] = useState<any>();
  const [hostImageFileSize, setHostImageFileSize] = useState("");

  // Upload State data
  const [uploading, setUploading] = useState(false);
  // const [showLeavePageModal, setShowLeavePageModal] = useState(false);
  const [showOnGoingUploadModal, setShowOnGoingUploadModal] = useState(false);

  // Progress data
  const [hostPhotoProgress, setHostPhotoProgress] = useState(0);
  const [hostPhotoUploadTimeLeft, setHostPhotoUploadTimeLeft] = useState(0);
  const [hostPhotoAlreadyUploaded, setHostPhotoAlreadyUploaded] = useState(0);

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
    if (hostName !== "" && hostRole !== "") {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  });

  const handleSaveHost = async (event: any) => {
    event?.preventDefault();
    setUploading(true);
    if (hostPhoto) {
      setShowOnGoingUploadModal(true);
    } else {
      setUploading(false);
      setShowOnGoingUploadModal(true);
    }
    const startTime = Date.now();
    let gottenPresignedUrl = false;
    let hostPhotoPresignedUrl = "";

    await axios
      .post(
        `${endpointUrl}/event/event-host/create`,
        {
          hostName,
          hostRole,
          hostBiography,
          hostPhoto,
          hostImageFileSize,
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
          gottenPresignedUrl = true;
          hostPhotoPresignedUrl = res.data.host_photo_presigned_url;
        } else if (res?.data?.message === "Trial Limit Excedded") {
          setShowTrialAccountUpgradeModal(true);
        } else {
          setShowSaveFailed(true);
          setTimeout(() => {
            setShowSaveFailed(false);
          }, 3000);
        }
      });

    if (gottenPresignedUrl && hostPhoto && hostPhotoPresignedUrl) {
      await axios.put(hostPhotoPresignedUrl, hostPhoto, {
        headers: {
          "Content-Type": hostPhoto?.type,
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / (progressEvent.total || 1)
          );
          const fileUploaded: any = processFileSize(progressEvent.loaded);
          setHostPhotoAlreadyUploaded(fileUploaded);
          setHostPhotoProgress(percentCompleted);
          setHostPhotoUploadTimeLeft(
            getUploadTimeLeft(
              startTime,
              progressEvent.loaded,
              progressEvent.total || 1
            )
          );
        },
      });
    } else if (gottenPresignedUrl && !hostPhoto) {
      setUploading(false);
      setShowSavedModal(true);
      setTimeout(() => {
        show(false);
      }, 1000);
      setTimeout(() => {
        created(true);
      }, 2000);
    }
  };

  useEffect(() => {
    if (hostPhotoProgress === 100) {
      setShowSavedModal(true);
      setTimeout(() => {
        setShowOnGoingUploadModal(false);
        show(false);
      }, 1000);
      setTimeout(() => {
        created(true);
      }, 2000);
    }
  }, [hostPhotoProgress]);

  return (
    <div className="w-full h-[800px]">
      <form className="h-[800px]" onSubmit={handleSaveHost}>
        <NewModal
          modalHeading="Add New Host"
          showModal
          setShowModal={() => {
            show(false);
          }}
        >
          {showTrialAccountUpgradeModal ? (
            <TrialAccountUpgradeModal
              isMobile={isMobile}
              closeButton={() => {
                setShowTrialAccountUpgradeModal(false);
                Router.reload();
              }}
            />
          ) : (
            <div className="space-y-4">
              <div className="w-full phone:w-full p-4 pb-12 h-full overflow-y-scroll no-scrollbar">
                <div className="phone:w-full">
                  <div className="space-y-6">
                    <CrestAgileInput
                      id="modalViewNameOfNewHost"
                      textLimit={255}
                      label="Host Name"
                      placeholder="Firstname and Surname"
                      value={hostName}
                      getInputedValue={setHostName}
                      variant="text"
                      width="full"
                      height="small"
                    />
                    <CrestAgileInput
                      id="modalViewRoleOfNewHost"
                      textLimit={255}
                      label="Host Role"
                      placeholder="E.g. CEO Crestagile"
                      value={hostRole}
                      getInputedValue={setHostRole}
                      variant="text"
                      width="full"
                      height="small"
                    />
                    <div>
                      <div className="w-full rounded-lg text-base text-white900 font-bold">
                        Upload Host Image
                      </div>
                      <div>
                        <FileUpload
                          type="image"
                          jpg
                          png
                          maximumFileSize="2GB"
                          fileSize={hostImageFileSize}
                          uploadFile={setHostPhoto}
                          uploadedFileName={"undefined"}
                          uploadedFileSize={setHostImageFileSize}
                          deleteUploadFile={() => {}}
                          fileUploadSuccess={false}
                          progress={hostPhotoProgress}
                          alreadyUploaded={hostPhotoAlreadyUploaded}
                          totalToUpload={hostPhoto}
                          timeLeft={hostPhotoUploadTimeLeft}
                          uploading={uploading}
                        />
                      </div>
                    </div>
                    <CrestAgileInput
                      id="modalViewBioOfNewHost"
                      textLimit={255}
                      label="Bio"
                      placeholder="Enter a brief biography of the event host"
                      value={hostBiography}
                      getInputedValue={setHostBiography}
                      variant="textarea"
                      required={false}
                      width="full"
                    />
                  </div>
                </div>
              </div>
              <div className="w-full border-t-2 absolute bottom-0 left-0  z-50 bg-white">
                <div className="w-full flex flex-row-reverse gap-x-2 p-4 ">
                  <div
                    className={
                      showSaveButton ? "" : "opacity-50 pointer-events-none"
                    }
                  >
                    <button type="submit" className="w-full">
                      <Button
                        id="modalViewSaveNewHost"
                        variant="primaryBlue500"
                        width="full"
                        onClick={() => {}}
                      >
                        <ButtonText>Save</ButtonText>
                      </Button>
                    </button>
                  </div>
                  <div>
                    <Button
                      id="cancelNewHostButton"
                      variant="secondaryBlack500"
                      width="full"
                      onClick={() => {
                        show(false);
                      }}
                    >
                      <ButtonText>Cancel</ButtonText>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </NewModal>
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
                Failed to create new host{" "}
              </div>
            </div>
          </Modal>
        ) : null}
      </div>
      {showOnGoingUploadModal ? (
        <Modal
          isOpen={showOnGoingUploadModal}
          onClose={() => {
            setShowOnGoingUploadModal(false);
          }}
        >
          <div className="py-8 space-y-12">
            <div className="w-full flex place-content-center">
              <Image src={Loading} width={106} height={106} alt="loading" />
            </div>
            <div className="space-y-6">
              <div>
                {hostPhoto ? (
                  <SelectedFile
                    uploading={uploading}
                    handleDelete={() => {}}
                    progress={hostPhotoProgress}
                    timeLeft={hostPhotoUploadTimeLeft}
                    showCancelButton={false}
                    showTitle={false}
                    fileName={hostPhoto.name}
                    type={hostPhoto.type}
                    alreadyUploaded={hostPhotoAlreadyUploaded}
                    totalToUpload={""}
                    fileSize={processFileSize(hostPhoto.size)}
                    handleClick={() => {}}
                    handleFileChange={() => {}}
                  />
                ) : (
                  ""
                )}
              </div>
              {!hostPhoto ? (
                <div className="w-[300px]" />
              ) : (
                <div>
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
              )}
            </div>
          </div>
        </Modal>
      ) : (
        ""
      )}
    </div>
  );
}

export default NewHost;
