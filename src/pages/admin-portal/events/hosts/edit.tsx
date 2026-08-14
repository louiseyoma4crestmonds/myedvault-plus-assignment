import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
// import Script from "next/script";
import Router from "next/router";
import Image from "next/image";
import { endpointUrl } from "src/services/connection";
import { getUploadTimeLeft } from "src/services/utilities/getUploadTimeLeft";
import axios from "axios";
import Loading from "public/images/loading.gif";
import {
  getEventHost,
  deleteHost,
  deleteHostImage,
} from "src/pages/api/events/admin";
import CrestAgileInput from "src/Admin/atoms/CrestAgileInput";
import Button from "src/Admin/atoms/Button";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import FileUpload from "src/Admin/organisms/FileUpload";
import Navigation from "src/Admin/organisms/Navigation";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import Modal from "@/sharedComponents/molecules/Modal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Delete from "@/sharedComponents/atoms/delete";
import { processFileSize } from "src/services/utilities/processFileSize";
import SelectedFile from "@/admin/organisms/SelectedFile";

function EditHost(): JSX.Element {
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showConfirmDeleteHostPhoto, setShowConfirmDeleteHostPhoto] =
    useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [fileUploadStatus, setFileUploadStatus] = useState<boolean>(false);
  const [hostToDelete, setHostToDelete] = useState<any>("");
  const [hostName, setHostName] = useState<string>();
  const [hostRole, setHostRole] = useState<string>();
  const [hostBiography, setHostBiography] = useState<string>();
  const [hostPhoto, setHostPhoto] = useState<any>();
  const [hostPhotoToUpload, setHostPhotoToUpload] = useState<any>();
  const [hostId, setHostId] = useState<string>();
  const [hostImageFileSize, setHostImageFileSize] = useState<any>("");
  const [wantsHostPhotoDeleted, setWantsHostPhotoDeleted] = useState(false);

  // Progress data
  const [uploading, setUploading] = useState(false);
  const [showOngoingUploadModal, setShowOngoingUploadModal] = useState(false);
  const [hostPhotoProgress, setHostPhotoProgress] = useState(0);
  const [hostPhotoUploadTimeLeft, setHostPhotoUploadTimeLeft] = useState(0);
  const [hostPhotoAlreadyUploaded, setHostPhotoAlreadyUploaded] = useState(0);

  // Function to delete host image
  const deleteHostPhoto = () => {
    if (wantsHostPhotoDeleted) {
      if (token !== undefined && token !== "" && hostId) {
        setShowConfirmDeleteHostPhoto(true);
      }
    }
  };

  useEffect(() => {
    if (hostPhoto) {
      if (hostPhoto === "undefined" || hostPhoto === "false") {
        setFileUploadStatus(false);
      } else {
        setFileUploadStatus(true);
      }
    }
  }, [hostPhoto]);

  useEffect(() => {
    if (wantsHostPhotoDeleted) {
      deleteHostPhoto();
      setWantsHostPhotoDeleted(false);
    }
  }, [wantsHostPhotoDeleted]);

  useEffect(() => {
    if (Router.query.hostId && token !== "") {
      getEventHost(token, Router.query.hostId).then((response) => {
        setHostPhoto(response?.data?.data[0]?.photo);
        setHostName(response?.data?.data[0]?.name);
        setHostRole(response?.data?.data[0]?.decor);
        setHostBiography(response?.data?.data[0]?.bio);
        setHostId(response?.data?.data[0]?.id);
        setHostImageFileSize(response?.data?.data[0]?.file_size);
      });
    }
  }, [token]);

  const subNavigationItems: any = ["all-events", "hosts"];
  const breadCrumbs: any = ["Home", "Events Manager", "Hosts", "Edit"];

  const handleSaveHost = async (event: any) => {
    event?.preventDefault();
    setUploading(true);
    setShowOngoingUploadModal(true);
    const startTime = Date.now();
    let gottenPresignedUrl = false;
    let hostPhotoPresignedUrl = "";

    if (hostPhotoToUpload instanceof File) {
      setHostPhoto(hostPhotoToUpload);
    }

    const response = await axios
      .post(
        `${endpointUrl}/event/event-host/update`,
        {
          hostName,
          hostRole,
          hostBiography,
          hostPhoto,
          hostPhotoToUpload,
          hostImageFileSize,
          hostId,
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
          if (res.data.host_photo_presigned_url === "not_specified") {
            setShowSavedModal(true);
            setShowOngoingUploadModal(false);
            setTimeout(() => {
              setShowSavedModal(false);
              Router.push({ pathname: "/admin-portal/events/hosts" });
            }, 2000);
          } else {
            hostPhotoPresignedUrl = res.data.host_photo_presigned_url;
          }
        } else {
          setShowSaveFailed(true);
          setTimeout(() => {
            setShowSaveFailed(false);
          }, 3000);
        }
      });

    if (gottenPresignedUrl) {
      if (hostPhotoPresignedUrl !== "not_specified") {
        await axios.put(hostPhotoPresignedUrl, hostPhotoToUpload, {
          headers: {
            "Content-Type": hostPhotoToUpload?.type,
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
    }
    console.log(response);
  };

  useEffect(() => {
    if (hostPhotoProgress === 100) {
      setShowSavedModal(true);
      setShowOngoingUploadModal(false);
      setTimeout(() => {
        Router.push({ pathname: "/admin-portal/events/hosts" });
      }, 1000);
    }
  }, [hostPhotoProgress]);

  return (
    <Navigation
      activeNavigationPaneItem={"events"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="hosts"
      breadCrumbs={breadCrumbs}
      title="Event: Edit Host - Admin"
    >
      <div className="w-full px-8 h-auto space-y-6  h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)]">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        <div className="pt-4 font-bold text-xl">{hostName}</div>
        <form onSubmit={handleSaveHost}>
          <div className=" bg-white h-auto rounded-lg">
            <div className="w-full p-4 space-y-4">
              <div className="w-full p-4 bg-white200 rounded-lg text-base text-white900 font-bold">
                Host Details
              </div>
              <div className="space-y-4 pb-6 w-10/12 phone:w-full">
                <CrestAgileInput
                  textLimit={255}
                  label="Host Name"
                  value={hostName}
                  placeholder={hostName}
                  getInputedValue={setHostName}
                  variant="text"
                  width="full"
                  height="small"
                />
                <CrestAgileInput
                  textLimit={255}
                  label="Host Role"
                  value={hostRole}
                  placeholder={hostRole}
                  getInputedValue={setHostRole}
                  variant="text"
                  width="full"
                  height="small"
                />
                <div className="w-full">
                  <div className="text-neutral-800 font-medium text-base">
                    Host Photo
                  </div>
                  <FileUpload
                    type="image"
                    png
                    jpg
                    maximumFileSize="2GB"
                    fileSize={hostImageFileSize}
                    uploadedFileSize={setHostImageFileSize}
                    uploadFile={setHostPhotoToUpload}
                    uploadedFileName={hostPhoto}
                    fileUploadSuccess={fileUploadStatus}
                    deleteUploadFile={setWantsHostPhotoDeleted}
                    progress={0}
                    alreadyUploaded={""}
                    totalToUpload={""}
                    timeLeft={""}
                    uploading={false}
                  />
                </div>
                <CrestAgileInput
                  textLimit={255}
                  label="Bio"
                  value={hostBiography}
                  placeholder={hostBiography}
                  getInputedValue={setHostBiography}
                  variant="textarea"
                  width="full"
                  height="small"
                />
              </div>
            </div>
          </div>
          <div className="w-full mt-4 space-y-2 hidden phone:inline-block flex  phone:flex-col">
            <div>
              <button type="submit" className="w-full">
                <Button
                  variant="primaryBlue500"
                  width="full"
                  onClick={() => {}}
                >
                  <ButtonText>Save changes</ButtonText>
                </Button>
              </button>
            </div>

            <div>
              <Button
                variant="secondaryPrimaryTwo500"
                width="full"
                onClick={() => {
                  Router.back();
                }}
              >
                <ButtonText>Back</ButtonText>
              </Button>
            </div>
            <div>
              <Button
                onClick={() => {
                  setHostToDelete(hostId);
                  setShowConfirmDelete(true);
                }}
                variant="secondaryRed500"
                width="full"
              >
                <ButtonText>Delete</ButtonText>
              </Button>
            </div>
          </div>
          <div className="w-full mt-4 pb-8 space-y-2 visible phone:hidden flex justify-between">
            <div className="self-center">
              <Button
                onClick={() => {
                  setHostToDelete(hostId);
                  setShowConfirmDelete(true);
                }}
                variant="secondaryRed500"
                width="full"
              >
                <ButtonText>Delete</ButtonText>
              </Button>
            </div>

            <div className="self-center flex gap-x-8">
              <div>
                <Button
                  variant="secondaryPrimaryTwo500"
                  width="full"
                  onClick={() => {
                    Router.back();
                  }}
                >
                  <ButtonText>Back</ButtonText>
                </Button>
              </div>
              <div>
                <button type="submit" className="w-full">
                  <Button
                    variant="primaryBlue500"
                    width="full"
                    onClick={() => {}}
                  >
                    <ButtonText>Save changes</ButtonText>
                  </Button>
                </button>
              </div>
            </div>
          </div>
        </form>
        <div className="w-full">
          {showDeleteModal ? (
            <ProcessSuccessfulModal
              closeModal={() => {
                setShowDeleteModal(false);
              }}
              action="Deleted"
            />
          ) : null}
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
          {/* Confirm single delete */}
          <div className="px-4">
            <Modal
              isOpen={showConfirmDelete}
              onClose={() => {
                setShowConfirmDelete(false);
              }}
            >
              <div className="w-full phone:w-[330px]">
                <div className="space-y-12 px-4">
                  <div className="w-full flex place-content-center ">
                    <div className="mt-8">
                      <Delete usage="Modal" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="text-xl font-medium">
                      Are you sure you want to delete this host?
                    </div>
                    <div>
                      All information related to this host will also be deleted
                    </div>
                  </div>

                  <div className="w-full flex gap-x-2 place-content-center">
                    <div>
                      <Button
                        variant="secondaryBlack500"
                        onClick={() => {
                          setShowConfirmDelete(false);
                        }}
                      >
                        <ButtonText>No, Cancel</ButtonText>
                      </Button>
                    </div>
                    <div>
                      <Button
                        variant="primaryRed500"
                        onClick={() => {
                          setShowConfirmDelete(false);
                          if (token) {
                            deleteHost(token, hostToDelete).then(
                              (response: any) => {
                                if (response?.data?.code === 200) {
                                  setShowDeleteModal(true);
                                  setTimeout(() => {
                                    setShowDeleteModal(true);
                                    Router.replace({
                                      pathname: "/admin-portal/events/hosts",
                                    });
                                  }, 2000);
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
          </div>

          {/* Confirm the delete of host photo */}
          <Modal
            isOpen={showConfirmDeleteHostPhoto}
            onClose={() => {
              setShowConfirmDeleteHostPhoto(false);
            }}
          >
            <div className="w-full">
              <div className="space-y-12 px-4">
                <div className="w-full flex place-content-center ">
                  <div className="mt-8">
                    <Delete usage="Modal" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="text-xl font-medium">
                    Are you sure you want to delete this photo?
                  </div>
                  <div>
                    This host will no longer have a profile photo attached to
                    it.
                  </div>
                </div>

                <div className="w-full flex gap-x-2 place-content-center">
                  <div>
                    <Button
                      variant="secondaryBlack500"
                      onClick={() => {
                        setShowConfirmDeleteHostPhoto(false);
                      }}
                    >
                      <ButtonText>No, Cancel</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <Button
                      variant="primaryRed500"
                      onClick={() => {
                        if (hostId) {
                          deleteHostImage(token, hostId).then(
                            (response: any) => {
                              if (response?.data?.code === 200) {
                                setShowConfirmDeleteHostPhoto(false);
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
                    {hostPhotoToUpload instanceof File ? (
                      <SelectedFile
                        uploading={uploading}
                        handleDelete={() => {}}
                        progress={hostPhotoProgress}
                        timeLeft={hostPhotoUploadTimeLeft}
                        showCancelButton={false}
                        showTitle={false}
                        fileName={hostPhotoToUpload.name}
                        type={hostPhotoToUpload.type}
                        alreadyUploaded={hostPhotoAlreadyUploaded}
                        totalToUpload={""}
                        fileSize={processFileSize(hostPhotoToUpload.size)}
                        handleClick={() => {}}
                        handleFileChange={() => {}}
                      />
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="w-full border border-dashed" />
                  {!(hostPhotoToUpload instanceof File) ? (
                    <div className="w-full">Host is being Saved...</div>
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
      </div>
    </Navigation>
  );
}

export default EditHost;
