import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import { deleteVideo, getAllTenantVideos } from "src/pages/api/videos/admin";
import { IVideos } from "src/services/dataTypeDefinition.type";
import Button from "src/Admin/atoms/Button";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import Navigation from "src/Admin/organisms/Navigation";
import Delete from "src/SharedComponents/atoms/delete";
import Pagination from "src/SharedComponents/molecules/Pagination";
import CheckBox from "src/SharedComponents/atoms/CheckBox";
import SearchBox from "src/SharedComponents/molecules/SearchBox";
import EmptyStateVideoIcon from "src/SharedComponents/atoms/EmptyStateVideoIcon";
import Moment from "react-moment";
import ButtonTrashIcon from "src/SharedComponents/atoms/ButtonTrashIcon";
import ButtonEditIcon from "src/SharedComponents/atoms/ButtonEditIcon";
import { useSession } from "next-auth/react";
import NewModal from "@/sharedComponents/molecules/NewModal/NewModal";
import Backdrop from "@/admin/molecules/Backdrop";
import Modal from "src/Candidate/molecules/Modal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import Edit from "@/sharedComponents/atoms/Edit";
// import { tawkLink } from "src/services/connection";

function AllVideos(): JSX.Element {
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const [summaryModalToShow, setSummaryModalToShow] = useState<any>();
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showConfirmBulkDelete, setShowConfirmBulkDelete] =
    useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [videoToDelete, setVideoToDelete] = useState<any>("");
  const [lengthOfVideoIdsToDelete, setLengthOfVideoIdsToDelete] =
    useState<number>(0);
  const [selectAllVideos, setSelectAllVideos] = useState<any>("");
  const [videoIdsToDelete, setVideoIdsTodelete] = useState<number[]>([]);

  const [showCreateVideoForm, setShowCreateVideoForm] =
    useState<boolean>(false);

  console.log(setVideoIdsTodelete, setShowCreateVideoForm);

  // Form data definitions

  const [allVideos, setAllVideos] = useState<any>(["e"]);
  const [showVideoSummaryModal, setShowVideoSummaryModal] =
    useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    if (token) {
      getAllTenantVideos(token).then((response: any) => {
        if (response?.status === 200) {
          setAllVideos(response.data.data);
        }
      });
    }
  }, [token]);

  const [checkBoxValue, setCheckBoxValue] = useState<boolean>(false);

  useEffect(() => {
    if (selectAllVideos[0] === "checkAllVideosDesktop" && selectAllVideos[1]) {
      setCheckBoxValue(true);
    } else {
      setCheckBoxValue(false);
    }
  }, [selectAllVideos]);

  const subNavigationItems: any = ["videos", "category"];
  const breadCrumbs: any = ["Home", "Video Library", "All Videos"];

  return (
    <Navigation
      activeNavigationPaneItem={"video-library"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="videos"
      breadCrumbs={breadCrumbs}
      title="Video Library- Admin"
    >
      <div className="w-full h-screen bg-white200 mt-6 h-[calc(100vh-120px)] px-4 phone:h-[calc(100vh-180px)]">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        {showCreateVideoForm ? (
          <div className="" />
        ) : allVideos?.length < 1 ? (
          <div className="flex place-contnet-center bg-white h-auto rounded-lg">
            <div className="w-full py-24 space-y-6  text-center text-white900">
              <div className="w-full flex place-content-center">
                <div>
                  <EmptyStateVideoIcon />
                </div>
              </div>

              <div className="space-y-3">
                <div id="noVideosYet" className="text-2xl font-bold">
                  No videos yet
                </div>
                <div className="text-sm font-normal text-white700">
                  Please click on the button below to add one
                </div>
                <div>
                  <Button
                    id="addVideoButton"
                    variant="primaryBlue500"
                    onClick={() => {
                      Router.push({
                        pathname: "/admin-portal/video-library/add-video",
                      });
                    }}
                  >
                    <div className="flex gap-x-2 text-white50">
                      <div>+</div>
                      <div>Add New Video</div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-screen bg-white200 space-y-4 ">
            <div className="w-full flex flex-row phone:flex-col gap-y-0 phone:gap-y-5 justify-between">
              <div className="w-[325px] phone:w-full">
                <SearchBox
                  placeholder="Search Video"
                  searchEndpointUrl=""
                  setFoundSearchResults={() => {}}
                  searchActivated={() => {}}
                />
              </div>
              <div className="w-[164px] phone:w-full">
                <Button
                  id="addNewVideoButton"
                  variant="primaryBlue500"
                  width="full"
                  onClick={() => {
                    Router.push({
                      pathname: "/admin-portal/video-library/add-video",
                    });
                  }}
                >
                  <div className="w-full flex gap-x-1.5 place-content-center">
                    <div>+</div>
                    <div>
                      <ButtonText>Add New Video</ButtonText>
                    </div>
                  </div>
                </Button>
              </div>
            </div>
            <div className="h-auto py-4 bg-white rounded-lg space-y-4">
              <div className=" px-4 flex justify-between">
                <div className="self-center">
                  {lengthOfVideoIdsToDelete} of {allVideos?.length} selected
                </div>
                <div
                  className={
                    checkBoxValue || lengthOfVideoIdsToDelete > 0
                      ? "self-center"
                      : "pointer-events-none opacity-10"
                  }
                >
                  <Button
                    variant="primaryRed500"
                    onClick={() => {
                      setShowConfirmBulkDelete(true);
                    }}
                  >
                    <ButtonText>Delete</ButtonText>
                  </Button>
                </div>
              </div>
              <div className="">
                <div className="px-4 phone:hidden">
                  <div>
                    <div className="flex bg-[#F9FAFB] h-auto px-2 py-4 text-black900 text-xs font-bold border-b">
                      <div className="w-1/12">
                        <div className="w-4 h-auto self-center">
                          <CheckBox
                            id={"checkAllVideosDesktop"}
                            checked={false}
                            getCheckedElement={setSelectAllVideos}
                            state="default"
                          />
                        </div>
                      </div>
                      <div className="w-4/12 self-center">VIDEO</div>
                      <div className="w-3/12 self-center">CATEGORY</div>
                      <div className="w-3/12 self-center">DATE ADDED</div>
                      <div className="w-1/12 self-center">ACTION</div>
                    </div>

                    {allVideos
                      ?.slice(
                        (currentPage - 1) * itemsPerPage,
                        currentPage * itemsPerPage
                      )
                      .map((video: IVideos, index: number) => (
                        <div className="webExistingVideo flex h-[50px] px-2  text-black500 text-xs  border-x border-b ">
                          <div className="w-1/12 self-center">
                            <CheckBox
                              id={video?.id?.toString()}
                              state="default"
                              checked={checkBoxValue}
                              getCheckedElement={() => {
                                let found = false;
                                let elementPosition = 0;
                                for (
                                  let i = 0;
                                  i < videoIdsToDelete.length;
                                  i += 1
                                ) {
                                  if (videoIdsToDelete[i] === video.id) {
                                    found = true;
                                    elementPosition = i;
                                  }
                                }
                                if (found) {
                                  videoIdsToDelete.splice(elementPosition, 1);
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete - 1
                                  );
                                }
                                if (!found) {
                                  videoIdsToDelete.push(video.id);
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete + 1
                                  );
                                }
                              }}
                            />
                          </div>
                          <div
                            id={`existingVideo${index + 1}`}
                            className="w-4/12 self-center text-black hover:text-blue500 hover:underline"
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {}}
                            onClick={() => {
                              Router.push({
                                pathname:
                                  "/admin-portal/video-library/videos/video-details",
                                query: {
                                  videoId: video.id,
                                },
                              });
                            }}
                          >
                            {video.title}
                          </div>
                          <div className="w-3/12 self-center">
                            {video?.category?.name}
                          </div>
                          <div className="w-3/12 self-center">
                            <Moment format="D/M/yy">{video.date_added}</Moment>
                          </div>

                          <div className="w-1/12 self-center">
                            <div className="flex  justify-between">
                              <div
                                id={`pencilIcon${index}`}
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  Router.push({
                                    pathname:
                                      "/admin-portal/video-library/videos/video-details",
                                    query: {
                                      videoId: video.id,
                                    },
                                  });
                                }}
                              >
                                <Edit />
                              </div>
                              <div
                                id={`deleteIcon${index}`}
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  setVideoToDelete(video.id);
                                  setShowConfirmDelete(true);
                                }}
                              >
                                <Delete usage="Page" />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="tablet:hiddden laptop:hidden desktop:hidden plasma:hidden ">
                  <div className="py-2  px-3 bg-[#f9fafb]  border-b rounded-t flex justify-between font-bold text-xs text-black900 ">
                    <div className="flex self-center gap-x-2">
                      <CheckBox
                        id={"checkAllVideosDesktop"}
                        checked={false}
                        getCheckedElement={setSelectAllVideos}
                        state="default"
                      />
                      <div className="self-center">NAME</div>
                    </div>
                  </div>
                  {allVideos
                    .slice(
                      (currentPage - 1) * itemsPerPage,
                      currentPage * itemsPerPage
                    )
                    .map((video: any) => (
                      <div className="mobileExistingVideo flex justify-between border py-2 px-3  underline ">
                        <div className="flex gap-x-2 self-center">
                          <div className="">
                            <CheckBox
                              id={video?.id?.toString()}
                              state="default"
                              checked={checkBoxValue}
                              getCheckedElement={() => {
                                let found = false;
                                let elementPosition = 0;
                                for (
                                  let i = 0;
                                  i < videoIdsToDelete.length;
                                  i += 1
                                ) {
                                  if (videoIdsToDelete[i] === video.id) {
                                    found = true;
                                    elementPosition = i;
                                  }
                                }
                                if (found) {
                                  videoIdsToDelete.splice(elementPosition, 1);
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete - 1
                                  );
                                }
                                if (!found) {
                                  videoIdsToDelete.push(video.id);
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete + 1
                                  );
                                }
                              }}
                            />
                          </div>
                          <div
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {}}
                            onClick={() => {
                              setVideoToDelete(video.id);
                              setSummaryModalToShow({
                                name: video.title,
                                videoCategory: video?.category?.name,
                                dateAdded: video.date_added,
                                categoryId: video.id.toString(),
                              });
                              setShowVideoSummaryModal(true);
                            }}
                            className="self-center text-primaryTwo500 hover:text-blue500 hover:underline"
                          >
                            {video.title}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div id="numberOfVideos" className="w-full text-center font-bold">
                {allVideos?.length} Videos
              </div>
              <div className="w-full flex gap-x-4 place-content-center">
                <Pagination
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPage}
                  listOfItems={allVideos}
                  setCurrentPage={(page) => {
                    setCurrentPage(page);
                  }}
                  setItemsPerPage={(n) => {
                    setItemsPerPage(n);
                    setCurrentPage(1);
                  }}
                  loadUserOption={() => {}}
                />
              </div>
            </div>
          </div>
        )}
        {/* Modals for the page */}
        <div className={showVideoSummaryModal ? "" : "hidden"}>
          <Backdrop>
            <NewModal
              modalHeading={summaryModalToShow?.name || ""}
              showModal={showVideoSummaryModal}
              setShowModal={setShowVideoSummaryModal}
            >
              <div>
                <div className="px-4 space-y-4 pb-6">
                  <div className="flex gap-x-3 text-sm mt-3 font-normal text-black500">
                    <div className="self-center">Category:</div>
                    <div className="self-center text-base font-medium text-black800">
                      {summaryModalToShow?.videoCategory}
                    </div>
                  </div>
                  <div className="flex gap-x-2 text-sm font-normal text-black500">
                    <div className="self-center">Date Created:</div>
                    <div className="self-center text-base font-medium text-black800">
                      <Moment format="D/M/yy">
                        {summaryModalToShow?.videoDate}
                      </Moment>
                    </div>
                  </div>
                </div>
                <div className="border-t">
                  <div className="flex gap-x-4 justify-between px-4 py-4">
                    <div className="w-full">
                      <Button
                        variant="secondaryRed500"
                        width="full"
                        onClick={() => {
                          setShowConfirmDelete(true);
                        }}
                      >
                        <div className="w-full flex  place-content-center">
                          <div className="self-center">
                            <ButtonTrashIcon />
                          </div>
                          <div className="self-center">
                            <ButtonText>Delete</ButtonText>
                          </div>
                        </div>
                      </Button>
                    </div>
                    <div className="w-full">
                      <Button
                        variant="secondaryBlue500"
                        width="full"
                        onClick={() => {
                          Router.push({
                            pathname:
                              "/admin-portal/video-library/videos/video-details",
                            query: { videoId: videoToDelete },
                          });
                        }}
                      >
                        <div className="w-full flex  place-content-center">
                          <div className="self-center">
                            <ButtonEditIcon />
                          </div>
                          <div className="self-center">Edit</div>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </NewModal>
          </Backdrop>
        </div>

        <div className="w-full">
          {showDeleteModal ? (
            <ProcessSuccessfulModal
              closeModal={() => {
                setShowDeleteModal(false);
              }}
              action="Deleted"
            />
          ) : null}
          <div className="">
            <Modal
              isOpen={showConfirmDelete}
              onClose={() => {
                setShowConfirmDelete(false);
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
                      Are you sure you want to delete this video?
                    </div>
                    <div>
                      All information related to this video will also be deleted
                    </div>
                  </div>

                  <div className="w-full flex gap-x-2 place-content-center">
                    <div>
                      <Button
                        variant="secondaryBlue500"
                        onClick={() => {
                          setShowConfirmDelete(false);
                        }}
                      >
                        <ButtonText>No, Cancel</ButtonText>
                      </Button>
                    </div>
                    <div>
                      <Button
                        id="modalDeleteButton"
                        variant="primaryRed500"
                        onClick={() => {
                          setShowConfirmDelete(false);
                          if (token) {
                            deleteVideo(token, videoToDelete).then(
                              (response: any) => {
                                setShowVideoSummaryModal(false);
                                if (response?.data?.code === 200) {
                                  setShowDeleteModal(true);

                                  setShowVideoSummaryModal(false);
                                  setTimeout(() => {
                                    Router.reload();
                                  }, 1000);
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
          {/* Confirm delete modal for bulk delete */}
          <div className="">
            <Modal
              isOpen={showConfirmBulkDelete}
              onClose={() => {
                setShowConfirmBulkDelete(false);
              }}
            >
              <div className="w-full">
                <div className="space-y-12 px-4">
                  <div className="w-full flex place-content-center ">
                    <div className="mt-8">
                      <Delete usage="Modal" />
                    </div>
                  </div>
                  <div className="w-full text-center space-y-4">
                    <div className="text-xl font-medium">
                      Are you sure you want to delete these videos?
                    </div>
                    <div>
                      All the videos you have selected and all information
                      related to each video will also be deleted
                    </div>
                  </div>

                  <div className="w-full flex gap-x-2 place-content-center">
                    <div>
                      <Button
                        variant="secondaryBlue500"
                        onClick={() => {
                          setShowConfirmBulkDelete(false);
                        }}
                      >
                        <ButtonText>No, Cancel</ButtonText>
                      </Button>
                    </div>
                    <div id="modalDeleteButtons">
                      <Button
                        variant="primaryRed500"
                        onClick={() => {
                          setShowConfirmBulkDelete(false);
                          if (checkBoxValue) {
                            for (let i = 0; i < allVideos.length; i += 1) {
                              if (token !== undefined && token !== "") {
                                deleteVideo(token, allVideos[i].id);
                              }
                            }
                            setTimeout(() => {
                              setShowDeleteModal(true);
                            }, 1000);
                          }
                          if (!checkBoxValue && videoIdsToDelete.length > 0) {
                            for (
                              let i = 0;
                              i < videoIdsToDelete.length;
                              i += 1
                            ) {
                              if (token !== undefined && token !== "") {
                                deleteVideo(token, videoIdsToDelete[i]);
                              }
                            }
                            setTimeout(() => {
                              setShowDeleteModal(true);
                            }, 1000);
                          }
                          setTimeout(() => {
                            Router.reload();
                          }, 2500);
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
        </div>
      </div>
    </Navigation>
  );
}

export default AllVideos;
