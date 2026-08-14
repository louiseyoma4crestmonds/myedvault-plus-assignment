import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import {
  deleteHost,
  getAllTenantsHost,
  searchTenantsHost,
} from "src/pages/api/events/admin";
import Button from "src/Admin/atoms/Button";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import NewHost from "src/Admin/organisms/NewHost";
import CheckBox from "src/SharedComponents/atoms/CheckBox";
import Edit from "src/SharedComponents/atoms/Edit";
import Delete from "src/SharedComponents/atoms/delete";
import { IEventHost } from "src/SharedComponents/TypeDefinition/ObjectTypes";
import Pagination from "src/SharedComponents/molecules/Pagination";
import Navigation from "src/Admin/organisms/Navigation";
import { useSession } from "next-auth/react";
import Modal from "src/Candidate/molecules/Modal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import LoadingState from "@/sharedComponents/atoms/LoadingState";
import MainSearchBox from "@/sharedComponents/molecules/MainSearchBox/MainSearchBox";
import SearchIcon from "@/sharedComponents/atoms/SearchIcon";
import InfoIcon from "@/admin/atoms/Icons/Info";
// import { tawkLink } from "src/services/connection";

function EventHosts(): JSX.Element {
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showConfirmBulkDelete, setShowConfirmBulkDelete] =
    useState<boolean>(false);
  const [showDefaultHostModal, setShowDefaultHostModal] =
    useState<boolean>(false);
  const [lengthOfHostIdsToDelete, setLengthOfHostIdsToDelete] =
    useState<number>(0);
  const [hostIdsToDelete, setHostIdsTodelete] = useState<number[]>([]);
  const [selectAllHosts, setSelectAllHosts] = useState<any>("");
  const [checkBoxValue, setCheckBoxValue] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [hostToDelete, setHostToDelete] = useState<any>("");
  const [showLoading, setShowLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    if (selectAllHosts[0] === "checkAllHostsDesktop" && selectAllHosts[1]) {
      setCheckBoxValue(true);
    } else {
      setCheckBoxValue(false);
    }
  }, [selectAllHosts]);

  // Form data definitions........
  const [showCreateHostForm, setShowCreateHostForm] = useState<boolean>(false);
  const [hostExists, setHostExist] = useState(false);
  const [hosts, setHosts] = useState<any>();

  useEffect(() => {
    if (token) {
      getAllTenantsHost(token, "yes").then((response: any) => {
        setHosts(response?.data.data[0]);
        if (response?.data.data[0].length > 0) {
          setHostExist(true);
        }
      });
    }
  }, [token]);

  useEffect(() => {
    if (searchTerm !== "" && searchTerm !== undefined && token) {
      setCurrentPage(1);
      if (searchTerm.length > 2) {
        searchTenantsHost(token, searchTerm).then((response) => {
          setHosts(response.data.data[0]);
        });
      } else {
        getAllTenantsHost(token, "yes").then((response: any) => {
          setHosts(response?.data.data[0]);
          if (response?.data.data[0].length > 0) {
            setHostExist(true);
          }
        });
      }
    }
  }, [searchTerm]);

  useEffect(() => {
    if (showDeleteModal && token) {
      getAllTenantsHost(token, "yes").then((response: any) => {
        setHosts(response?.data.data[0]);
        if (response?.data.data[0].length > 0) {
          setHostExist(true);
        }
      });
    }
  }, [showDeleteModal]);

  const subNavigationItems: any = ["all-events", "hosts"];
  // const breadCrumbs: any = ["Home", "Events Management", "Hosts"];
  const [breadCrumbs, setbreadCrumbs] = useState<any>([
    "Home",
    "Events Management",
    "Hosts",
  ]);

  useEffect(() => {
    if (showCreateHostForm) {
      setbreadCrumbs(["Home", "Events Management", "Hosts", "Add Host"]);
    } else {
      setbreadCrumbs(["Home", "Events Management", "Hosts"]);
    }
  }, [showCreateHostForm]);

  console.log(setHostIdsTodelete);

  return (
    <Navigation
      activeNavigationPaneItem={"events"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="hosts"
      breadCrumbs={breadCrumbs}
      title="Events: Host - Admin"
    >
      <div className="w-full px-4 bg-white200 overflow-y-scroll no-scrollbar h-[calc(100vh-120px)] phone:h-[calc(100vh-180px)]">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        {showCreateHostForm ? (
          <div className="">
            <NewHost created={() => {}} show={setShowCreateHostForm} />
          </div>
        ) : hosts === undefined ? (
          <LoadingState />
        ) : hostExists ? (
          <div className="w-full bg-white200 py-4 space-y-6 ">
            <div className="phone:space-y-4 flex flex-row flex-row-reverse phone:flex-col  justify-between">
              <div className="">
                <div className="visible laptop:hidden desktop:hidden plasma:hidden tablet:hidden">
                  <Button
                    variant="primaryBlue500"
                    width="full"
                    onClick={() => {
                      // setShowCreateHostForm(true);
                      Router.push({
                        pathname: "/admin-portal/events/create-host",
                      });
                    }}
                  >
                    <div className="w-full flex gap-x-1.5 place-content-center">
                      <div>+</div>
                      <div>
                        <ButtonText>Add New Host</ButtonText>
                      </div>
                    </div>
                  </Button>
                </div>
                <div className="visible phone:hidden ">
                  <Button
                    variant="primaryBlue500"
                    width="auto"
                    onClick={() => {
                      // setShowCreateHostForm(true);
                      Router.push({
                        pathname: "/admin-portal/events/create-host",
                      });
                    }}
                  >
                    <div
                      id="addNewHostButton"
                      className="w-full flex gap-x-1.5 place-content-center"
                    >
                      <div>+</div>
                      <div>
                        <ButtonText>Add New Host</ButtonText>
                      </div>
                    </div>
                  </Button>
                </div>
              </div>
              <div className="">
                <MainSearchBox
                  placeholder="Search Host"
                  retrieveSearchTerm={setSearchTerm}
                />
              </div>
            </div>
            <div className="bg-white px-2 py-4 rounded-lg space-y-4">
              {searchTerm.length > 2 && hosts.length < 1 ? (
                ""
              ) : (
                <div className="flex justify-between">
                  <div className="self-center">
                    {checkBoxValue ? hosts.length : hostIdsToDelete.length} of{" "}
                    {hosts.length} selected
                  </div>
                  <div
                    className={
                      checkBoxValue || lengthOfHostIdsToDelete > 0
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
              )}

              {searchTerm.length > 2 && hosts.length < 1 ? (
                ""
              ) : (
                <div className="py-2 px-4 bg-[#f9fafb] border-b flex justify-between font-bold text-xs text-black900">
                  <div className="flex self-center gap-x-2">
                    <CheckBox
                      id={"checkAllHostsDesktop"}
                      state="default"
                      checked={false}
                      getCheckedElement={setSelectAllHosts}
                    />
                    <div className="self-center">HOSTS</div>
                  </div>

                  <div className="self-center">ACTION</div>
                </div>
              )}

              <div>
                {/* Check if search was initiated */}
                {searchTerm.length > 2 ? (
                  hosts.length < 1 ? (
                    <div className="w-full space-y-8 py-16">
                      <div className="w-full h-full mt-8 flex place-content-center ">
                        <div className=" self-center">
                          <SearchIcon usage="Page" />
                        </div>
                      </div>
                      <div className="text-center text-black500">
                        No search results for the host specified
                      </div>
                    </div>
                  ) : (
                    <div>
                      {hosts
                        .slice(
                          (currentPage - 1) * itemsPerPage,
                          currentPage * itemsPerPage
                        )
                        .map((eventHost: IEventHost, index: number) => (
                          <div className="webExistingHosts flex justify-between border-b px-4 py-2">
                            <div className="flex gap-x-2 self-center">
                              <div
                                className={
                                  eventHost.name === "default" ? "hidden" : ""
                                }
                              >
                                <CheckBox
                                  id={eventHost?.id?.toString()}
                                  state="default"
                                  checked={checkBoxValue}
                                  getCheckedElement={() => {
                                    let found = false;
                                    let elementPosition = 0;
                                    for (
                                      let i = 0;
                                      i < hostIdsToDelete.length;
                                      i += 1
                                    ) {
                                      if (hostIdsToDelete[i] === eventHost.id) {
                                        found = true;
                                        elementPosition = i;
                                      }
                                    }
                                    if (found) {
                                      hostIdsToDelete.splice(
                                        elementPosition,
                                        1
                                      );
                                      setLengthOfHostIdsToDelete(
                                        lengthOfHostIdsToDelete - 1
                                      );
                                    }
                                    if (!found) {
                                      hostIdsToDelete.push(eventHost.id);
                                      setLengthOfHostIdsToDelete(
                                        lengthOfHostIdsToDelete + 1
                                      );
                                    }
                                  }}
                                />
                              </div>
                              <div
                                className={
                                  eventHost.name === "default"
                                    ? "w-6 h-6"
                                    : "hidden"
                                }
                              />
                              <div
                                id={`existingHost${index + 1}`}
                                className="self-center hover:text-blue500 hover:underline"
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  Router.push({
                                    pathname: "/admin-portal/events/hosts/edit",
                                    query: {
                                      hostId: eventHost.id,
                                    },
                                  });
                                }}
                              >
                                {eventHost.name}
                              </div>
                            </div>
                            <div className="flex gap-x-4 self-center">
                              <div className="flex gap-x-4 self-center">
                                {eventHost.name === "default" ? (
                                  <div
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {
                                      setShowDefaultHostModal(true);
                                    }}
                                    onClick={() => {
                                      setShowDefaultHostModal(true);
                                    }}
                                  >
                                    <InfoIcon />
                                  </div>
                                ) : (
                                  <div className="flex gap-x-4 self-center">
                                    <div
                                      tabIndex={0}
                                      role="button"
                                      onKeyDown={() => {}}
                                      onClick={() => {
                                        Router.push({
                                          pathname:
                                            "/admin-portal/events/hosts/edit",
                                          query: {
                                            hostId: eventHost.id,
                                          },
                                        });
                                      }}
                                    >
                                      <Edit />
                                    </div>
                                    <div
                                      className={
                                        eventHost.name === "default"
                                          ? "pointer-events-none opacity-40"
                                          : ""
                                      }
                                      tabIndex={0}
                                      role="button"
                                      onKeyDown={() => {}}
                                      onClick={() => {
                                        setHostToDelete(eventHost.id);
                                        setShowConfirmDelete(true);
                                      }}
                                    >
                                      <Delete usage="Page" />
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  )
                ) : (
                  <div>
                    {hosts
                      .slice(
                        (currentPage - 1) * itemsPerPage,
                        currentPage * itemsPerPage
                      )
                      .map((eventHost: IEventHost, index: number) => (
                        <div className="webExistingHosts flex justify-between border-b px-4 py-2">
                          <div className="flex gap-x-2 self-center">
                            <div
                              className={
                                eventHost.name === "default" ? "hidden" : ""
                              }
                            >
                              <CheckBox
                                id={eventHost?.id?.toString()}
                                state="default"
                                checked={checkBoxValue}
                                getCheckedElement={() => {
                                  let found = false;
                                  let elementPosition = 0;
                                  for (
                                    let i = 0;
                                    i < hostIdsToDelete.length;
                                    i += 1
                                  ) {
                                    if (hostIdsToDelete[i] === eventHost.id) {
                                      found = true;
                                      elementPosition = i;
                                    }
                                  }
                                  if (found) {
                                    hostIdsToDelete.splice(elementPosition, 1);
                                    setLengthOfHostIdsToDelete(
                                      lengthOfHostIdsToDelete - 1
                                    );
                                  }
                                  if (!found) {
                                    hostIdsToDelete.push(eventHost.id);
                                    setLengthOfHostIdsToDelete(
                                      lengthOfHostIdsToDelete + 1
                                    );
                                  }
                                }}
                              />
                            </div>
                            <div
                              className={
                                eventHost.name === "default"
                                  ? "w-6 h-6"
                                  : "hidden"
                              }
                            />
                            <div
                              id={`existingHost${index + 1}`}
                              className="self-center hover:text-blue500 hover:underline"
                              tabIndex={0}
                              role="button"
                              onKeyDown={() => {}}
                              onClick={() => {
                                if (eventHost.name === "default") {
                                  setShowDefaultHostModal(true);
                                } else {
                                  Router.push({
                                    pathname: "/admin-portal/events/hosts/edit",
                                    query: {
                                      hostId: eventHost.id,
                                    },
                                  });
                                }
                              }}
                            >
                              {eventHost.name}
                            </div>
                          </div>
                          <div className="flex gap-x-4 self-center">
                            <div className="flex gap-x-4 self-center">
                              {eventHost.name === "default" ? (
                                <div
                                  tabIndex={0}
                                  role="button"
                                  onKeyDown={() => {
                                    setShowDefaultHostModal(true);
                                  }}
                                  onClick={() => {
                                    setShowDefaultHostModal(true);
                                  }}
                                >
                                  <InfoIcon />
                                </div>
                              ) : (
                                <div className="flex gap-x-4 self-center">
                                  <div
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {}}
                                    onClick={() => {
                                      Router.push({
                                        pathname:
                                          "/admin-portal/events/hosts/edit",
                                        query: {
                                          hostId: eventHost.id,
                                        },
                                      });
                                    }}
                                  >
                                    <Edit />
                                  </div>
                                  <div
                                    className={
                                      eventHost.name === "default"
                                        ? "pointer-events-none opacity-40"
                                        : ""
                                    }
                                    tabIndex={0}
                                    role="button"
                                    onKeyDown={() => {}}
                                    onClick={() => {
                                      setHostToDelete(eventHost.id);
                                      setShowConfirmDelete(true);
                                    }}
                                  >
                                    <Delete usage="Page" />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <div className="w-full  flex phone:flex-col">
                <div
                  id="numberOfEventHosts"
                  className="w-full px-4 self-center phone:text-center font-bold"
                >
                  {hosts.length} Host
                </div>
                <div className="w-full flex gap-x-1 place-content-center">
                  <Pagination
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                    listOfItems={hosts}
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
          </div>
        ) : (
          <div className="w-full bg-white200 flex place-content-center bg-white h-full px-4 pb-4 mt-8 phone:mt-4 phone:pt-4 rounded-lg">
            <div className="w-full flex place-content-center bg-white  h-full self-center  text-center text-white900">
              <div className="h-screen self-center flex place-content-center">
                <div className="self-center w-full  ">
                  <div className="h-full self-center  space-y-3">
                    <div className="text-2xl font-bold">No Host Added</div>
                    <div>Please add a host to get started</div>
                    <div>
                      <Button
                        variant="primaryPrimaryTwo500"
                        onClick={() => {
                          setShowCreateHostForm(true);
                        }}
                      >
                        <div className="flex gap-x-2 text-white50 font-normal text-sm">
                          <div>+</div>
                          <div>Add Host</div>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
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
            {/* Confirm single delete */}
            <Modal
              isOpen={showConfirmDelete}
              onClose={() => {
                setShowConfirmDelete(false);
              }}
            >
              <div className="w-[340px] text-center">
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
                          setShowLoading(true);
                          setTimeout(() => {
                            setShowLoading(true);
                          }, 1000);
                          if (token) {
                            deleteHost(token, hostToDelete).then(
                              (response: any) => {
                                if (response?.data?.code === 200) {
                                  setShowLoading(false);
                                  setTimeout(() => {
                                    setShowDeleteModal(true);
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
            <Modal
              isOpen={showDefaultHostModal}
              onClose={() => {
                setShowDefaultHostModal(false);
              }}
            >
              <div className="mt-8 flex place-content-center">
                <div className="w-8/12 text-center space-y-4">
                  <div className="flex place-content-center">
                    <InfoIcon height="94" width="94" />
                  </div>
                  <div className="text-3xl font-bold">
                    Default Host Explained
                  </div>
                  <div className="text-center text-white700">
                    The default host is used if an events assigned host is
                    deleted. Ensure you create a host first before assigning or
                    editing event hosts.
                  </div>
                  <div className="w-full flex place-content-center">
                    <div className="py-4 w-8/12">
                      <Button
                        onClick={() => {
                          setShowDefaultHostModal(false);
                        }}
                        width="full"
                        variant="primaryBlue500"
                      >
                        <ButtonText>Ok, got It</ButtonText>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Modal>
            {/* Confirm bulk delete */}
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
                      Are you sure you want to delete these hosts?
                    </div>
                    <div>
                      All the hosts you have selected and all information
                      related to each host will also be deleted
                    </div>
                  </div>

                  <div className="w-full flex gap-x-2 place-content-center">
                    <div>
                      <Button
                        variant="secondaryBlack500"
                        onClick={() => {
                          setShowConfirmBulkDelete(false);
                        }}
                      >
                        <ButtonText>No, Cancel</ButtonText>
                      </Button>
                    </div>
                    <div>
                      <Button
                        variant="primaryRed500"
                        onClick={() => {
                          setShowConfirmBulkDelete(false);
                          setShowLoading(true);
                          if (checkBoxValue) {
                            for (let i = 0; i < hosts.length; i += 1) {
                              if (token !== undefined && token !== "") {
                                deleteHost(token, hosts[i].id).then(
                                  (response: any) => {
                                    if (response?.data?.code === 200) {
                                      console.log("");
                                    }
                                  }
                                );
                              }
                            }
                            setTimeout(() => {
                              setShowDeleteModal(true);
                              Router.reload();
                            }, 3000);
                          }
                          if (!checkBoxValue && hostIdsToDelete.length > 0) {
                            for (
                              let i = 0;
                              i < hostIdsToDelete.length;
                              i += 1
                            ) {
                              if (token !== undefined && token !== "") {
                                deleteHost(
                                  token,
                                  hostIdsToDelete[i].toString()
                                ).then((response: any) => {
                                  if (response?.data?.code === 200) {
                                    console.log("");
                                  }
                                });
                              }
                            }
                            setTimeout(() => {
                              setShowDeleteModal(true);
                              Router.reload();
                            }, 3000);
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

          {showLoading ? <LoadingState /> : null}
        </div>
      </div>
    </Navigation>
  );
}

export default EventHosts;
