import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
// import Script from "next/script";
import { endpointUrl } from "src/services/connection";
import axios from "axios";
import Image from "next/image";
import { processFileSize } from "src/services/utilities/processFileSize";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import Router from "next/router";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Modal from "@/sharedComponents/molecules/Modal";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
import Button from "@/admin/atoms/Button";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import FileUpload from "@/admin/organisms/FileUpload";
import Navigation from "@/admin/organisms/Navigation";
import SelectedFile from "@/admin/organisms/SelectedFile";
import Loading from "public/images/loading.gif";

function NewHost(): JSX.Element {
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [saveAndAddAnother, setSaveAndAddAnother] = useState<boolean>(false);
  const [showSaveButton, setShowSaveButton] = useState<boolean>(false);
  const [showTrialAccountUpgradeModal, setShowTrialAccountUpgradeModal] =
    useState<boolean>(false);

  const [hostName, setHostName] = useState<string>("");
  const [hostRole, setHostRole] = useState<string>("");
  const [hostBiography, setHostBiography] = useState<string>("");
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
    if (hostName !== "" && hostRole !== "" && uploading === false) {
      setShowSaveButton(true);
    } else {
      setShowSaveButton(false);
    }
  }, [hostName, hostRole, hostBiography, uploading]);

  const handleSaveEvent = async (event: any) => {
    event?.preventDefault();
    setUploading(true);

    const startTime = Date.now();
    let gottenPresignedUrl = false;
    let hostPhotoPresignedUrl = "";
    const response = await axios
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
          if (res?.data?.message === "No Host Image") {
            setShowSavedModal(true);
            setTimeout(() => {
              setShowOnGoingUploadModal(false);
              setShowSavedModal(false);
              if (!saveAndAddAnother) {
                Router.push({ pathname: "/admin-portal/events/hosts" });
              } else {
                Router.reload();
              }
            }, 2000);
          } else {
            gottenPresignedUrl = true;
            setShowOnGoingUploadModal(true);
            hostPhotoPresignedUrl = res.data.host_photo_presigned_url;
          }
        } else if (res?.data?.message === "Trial Limit Excedded") {
          setShowTrialAccountUpgradeModal(true);
        } else {
          setShowSaveFailed(true);
          setTimeout(() => {
            setShowSaveFailed(false);
          }, 3000);
        }
      });
    if (gottenPresignedUrl) {
      // setShowOnGoingUploadModal(true);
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
    }
    console.log(response);
    /*
    createHost(token, {
      hostName,
      hostRole,
      hostBiography,
      hostPhoto,
      hostImageFileSize,
    }).then((response: any) => {
      if (response?.data?.code === 201) {
        setShowLoading(false);
        if (!saveAndAddAnother) {
          setShowSavedModal(true);
          Router.reload();
        }
      } else if (response?.data?.message === "Trial Limit Excedded") {
        setShowTrialAccountUpgradeModal(true);
      } else {
        setShowSaveFailed(true);
        setTimeout(() => {
          setShowSaveFailed(false);
        }, 1000);
      }
    });
    */
  };

  useEffect(() => {
    if (hostPhotoProgress === 100) {
      setShowSavedModal(true);
      setTimeout(() => {
        setShowOnGoingUploadModal(false);
        setShowSavedModal(false);
        if (!saveAndAddAnother) {
          Router.push({ pathname: "/admin-portal/events/hosts" });
        } else {
          Router.reload();
        }
      }, 2000);
    }
  }, [hostPhotoProgress]);

  const subNavigationItems: any = ["all-events", "hosts"];
  const breadCrumbs: any = ["Home", "Events Management", "Hosts"];

  return (
    <Navigation
      activeNavigationPaneItem={"events"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="hosts"
      breadCrumbs={breadCrumbs}
      title="Event: Create Host - Admin"
    >
      <div className="w-full h-screen bg-white200  px-4 h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)]">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        <form className="" onSubmit={handleSaveEvent}>
          <div className="w-full">
            <div className="w-full h-auto mb-8 space-y-6">
              <div className="pt-4 font-bold text-xl">Add Host</div>
              <div className="bg-white h-full rounded-lg">
                <div className="w-full p-4 space-y-4">
                  <div className="w-full h-[44px] p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                    Host Details
                  </div>
                  <div className="space-y-4 pb-6">
                    <CrestAgileInput
                      id="pageViewNameOfNewHost"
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
                      id="pageViewRoleOfNewHost"
                      textLimit={255}
                      label="Host Role"
                      placeholder="E.g. CEO Crestagile"
                      value={hostRole}
                      getInputedValue={setHostRole}
                      variant="text"
                      width="full"
                      height="small"
                    />
                    <div className="w-full">
                      <div className="w-full rounded-lg text-base text-white900 font-bold">
                        Upload Host Image
                      </div>
                      <div className="w-full">
                        <FileUpload
                          type="image"
                          png
                          jpg
                          maximumFileSize="2GB"
                          fileSize={hostImageFileSize}
                          uploadFile={setHostPhoto}
                          uploadedFileName={"undefined"}
                          uploadedFileSize={setHostImageFileSize}
                          deleteUploadFile={() => {}}
                          fileUploadSuccess={false}
                          progress={0}
                          alreadyUploaded={""}
                          totalToUpload={""}
                          timeLeft={""}
                          uploading={false}
                        />
                      </div>
                    </div>
                    <CrestAgileInput
                      id="pageViewBioOfNewHost"
                      textLimit={255}
                      label="Bio"
                      required={false}
                      placeholder="Enter a brief biography of the event host"
                      value={hostBiography}
                      getInputedValue={setHostBiography}
                      variant="textarea"
                      width="full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full space-y-2 hidden phone:inline-block flex  phone:flex-col pb-32">
              <div
                className={
                  showSaveButton
                    ? "self-center space-y-2"
                    : "self-center opacity-50 pointer-events-none space-y-2"
                }
              >
                <div>
                  <button type="submit" className="w-full">
                    <Button
                      id="mobilePageViewSaveNewHost"
                      variant="primaryPrimaryTwo500"
                      width="full"
                      onClick={() => {}}
                    >
                      <ButtonText>Save</ButtonText>
                    </Button>
                  </button>
                </div>

                <div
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
                    <Button
                      id="mobilePageViewSaveAndAddAnotherNewHost"
                      variant="secondaryPrimaryTwo500"
                      width="full"
                    >
                      <ButtonText>Save and add another</ButtonText>
                    </Button>
                  </button>
                </div>
              </div>

              <div>
                <Button
                  id="cancelNewHostButton"
                  onClick={() => {
                    Router.back();
                  }}
                  variant="secondaryPrimaryTwo500"
                  width="full"
                >
                  <ButtonText>Back</ButtonText>
                </Button>
              </div>
            </div>
            <div className="w-full pb-8 space-y-2 visible phone:hidden flex   justify-between">
              <div className="self-center">
                <Button
                  id="newHostBackButton"
                  onClick={() => {
                    Router.back();
                  }}
                  variant="secondaryPrimaryTwo500"
                  width="full"
                >
                  <ButtonText>Back</ButtonText>
                </Button>
              </div>

              <div
                className={
                  showSaveButton
                    ? "self-center"
                    : "self-center opacity-50 pointer-events-none"
                }
              >
                <div className="self-center flex gap-x-8">
                  <div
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
                      <Button
                        id="webPageViewSaveAndAddAnotherNewHost"
                        variant="secondaryPrimaryTwo500"
                        width="full"
                      >
                        <ButtonText>Save and add another</ButtonText>
                      </Button>
                    </button>
                  </div>
                  <div>
                    <button type="submit" className="w-full">
                      <Button
                        id="webPageViewSaveNewHost"
                        variant="primaryBlue500"
                        width="full"
                        onClick={() => {}}
                      >
                        <ButtonText>Save</ButtonText>
                      </Button>
                    </button>
                  </div>
                </div>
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
                  Failed to create new host{" "}
                </div>
              </div>
            </Modal>
          ) : null}
        </div>
        <div>
          {showTrialAccountUpgradeModal ? (
            <TrialAccountUpgradeModal
              isMobile={isMobile}
              closeButton={() => {
                setShowTrialAccountUpgradeModal(false);
                Router.push({ pathname: "/admin-portal/events/hosts" });
              }}
            />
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
                <Image src={Loading} width={106} height={106} />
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
                        Note that your uploads will continue, we will notify you
                        once uploads are complete.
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
    </Navigation>
  );
}

export default NewHost;
