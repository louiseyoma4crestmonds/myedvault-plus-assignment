import { useEffect, useState } from "react";
import Router from "next/router";
// import Script from "next/script";
import {
  deleteCategory,
  getAllTenantCategories,
  createCategory,
} from "src/pages/api/videos/admin";

import Button from "src/Admin/atoms/Button";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import Navigation from "src/Admin/organisms/Navigation";
// import NewVideo from "src/Admin/organisms/NewVideo";
import Pagination from "src/SharedComponents/molecules/Pagination";
// import { IVideo } from "src/SharedComponents/TypeDefinition/ObjectTypes";
import CheckBox from "src/SharedComponents/atoms/CheckBox";
import SearchBox from "src/SharedComponents/molecules/SearchBox";
import EmptyStateCategoryIcon from "src/SharedComponents/atoms/EmptyStateCategoryIcon";
import Moment from "react-moment";
import ButtonTrashIcon from "src/SharedComponents/atoms/ButtonTrashIcon";
import ButtonEditIcon from "src/SharedComponents/atoms/ButtonEditIcon";
import { useSession } from "next-auth/react";
import Delete from "src/SharedComponents/atoms/delete";
import NewModal from "@/sharedComponents/molecules/NewModal/NewModal";
// import { IVideoSummary } from "src/services/dataTypeDefinition.type";
import Backdrop from "@/admin/molecules/Backdrop";
import Modal from "src/Candidate/molecules/Modal";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import CrestAgileInput from "@/admin/atoms/CrestAgileInput";
import Edit from "@/sharedComponents/atoms/Edit";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import TrialAccountUpgradeModal from "@/sharedComponents/molecules/TrialAccountUpgradeModal";
// import { tawkLink } from "src/services/connection";

function Category(): JSX.Element {
  const { data: session } = useSession();
  const token = session?.user.user.token.token.userData.data[0].token ?? "";
  const [summaryModalToShow, setSummaryModalToShow] = useState<any>();
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showConfirmBulkDelete, setShowConfirmBulkDelete] =
    useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [categoryToDelete, setCategoryToDelete] = useState<any>("");
  const [lengthOfVideoIdsToDelete, setLengthOfVideoIdsToDelete] =
    useState<number>(0);
  const [selectAllCategories, setSelectAllCategories] = useState<any>("");
  const [categoryIdsToDelete, setCategoryIdsTodelete] = useState<number[]>([]);
  const [showCreateCategoryModal, setShowCreateCategoryModal] = useState(false);
  const [categoryName, setVideoCategory] = useState<string>("");
  // const [categoryId, setCategoryId] = useState<any>();
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [showTrialAccountUpgradeModal, setShowTrialAccountUpgradeModal] =
    useState<boolean>(false);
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

  // Form data definitions

  const [allCategories, setAllCategories] = useState<any>([]);
  const [showVideoCategorySummaryModal, setShowVideoCategorySummaryModal] =
    useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    if (token) {
      getAllTenantCategories(token, "notAll").then((response: any) => {
        if (response?.status === 200) {
          setAllCategories(response?.data.data[0]);
        }
      });
    }
  }, [token]);

  const [checkBoxValue, setCheckBoxValue] = useState<boolean>(false);

  useEffect(() => {
    if (
      selectAllCategories[0] === "checkAllVideosDesktop" &&
      selectAllCategories[1]
    ) {
      setCheckBoxValue(true);
    } else {
      setCheckBoxValue(false);
    }
  }, [selectAllCategories]);

  console.log(setCategoryIdsTodelete);

  const subNavigationItems: any = ["videos", "category"];
  const breadCrumbs: any = ["Home", "Video Library", "Category"];

  return (
    <Navigation
      activeNavigationPaneItem={"video-library"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="category"
      breadCrumbs={breadCrumbs}
      title="Video Category - Admin"
    >
      <div className="w-full h-screen bg-white200 mt-6 h-[calc(100vh-120px)] px-4 phone:h-[calc(100vh-180px)] ">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        {showCreateCategoryModal ? (
          <div className="">{/* <NewVideo /> */}</div>
        ) : allCategories.length < 1 ? (
          <div className="flex place-contnet-center bg-white h-auto rounded-lg">
            <div className="w-full py-24 space-y-6  text-center text-white900">
              <div className="w-full flex place-content-center">
                <div>
                  <EmptyStateCategoryIcon />
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-2xl font-bold">No Category yet</div>
                <div className="text-sm font-normal text-white700">
                  Please click on the button below to add one
                </div>
                <div>
                  <Button
                    variant="primaryBlue500"
                    onClick={() => {
                      setShowCreateCategoryModal(true);
                    }}
                  >
                    <div className="flex gap-x-2 text-white50">
                      <div>+</div>
                      <div>Create Category</div>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-auto bg-white200 space-y-4 ">
            <div className="w-full flex flex-row phone:flex-col gap-y-0 phone:gap-y-5 justify-between">
              <div className="w-[325px] phone:w-full">
                <SearchBox
                  placeholder="Search Category"
                  searchEndpointUrl=""
                  setFoundSearchResults={() => {}}
                  searchActivated={() => {}}
                />
              </div>
              <div className="w-[164px] phone:w-full">
                <Button
                  id="addNewCategoryButton"
                  variant="primaryBlue500"
                  width="full"
                  onClick={() => {
                    setShowCreateCategoryModal(true);
                  }}
                >
                  <div className="w-full flex gap-x-1.5 place-content-center">
                    <div>+</div>
                    <div>
                      <ButtonText>Add Category</ButtonText>
                    </div>
                  </div>
                </Button>
              </div>
            </div>

            <div className="h-auto pb-[39px] bg-white rounded-lg space-y-4">
              <div className="py-3 px-4  flex justify-between">
                <div className="self-center">
                  {categoryIdsToDelete.length} of {allCategories.length}{" "}
                  selected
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
                    <div className="flex bg-[#F9FAFB] h-[50px] px-2 pt-4 text-black900 text-xs font-bold border-b">
                      <div className="w-1/12">
                        <div className="w-4 h-4">
                          <CheckBox
                            id={"checkAllVideosDesktop"}
                            checked={false}
                            getCheckedElement={setSelectAllCategories}
                            state="default"
                          />
                        </div>
                      </div>
                      <div className="w-4/12">CATEGORY</div>
                      <div className="w-3/12">NO OF VIDEOS</div>
                      <div className="w-3/12">DATE ADDED</div>
                      <div className="w-1/12">ACTION</div>
                    </div>

                    {allCategories
                      ?.slice(
                        (currentPage - 1) * itemsPerPage,
                        currentPage * itemsPerPage
                      )
                      .map((category: any) => (
                        <div className={category.name==="no category"?"pointer-events-none cursor-not-allowed opacity-50":"pointer-events-auto cursor-pointer"}>
                        <div className="webExistingVideoCategories flex h-[50px] px-2 pt-4 text-black500 text-xs  border-x border-b">
                          <div className="w-1/12">
                            <CheckBox
                              id={category?.id?.toString()}
                              state="default"
                              checked={checkBoxValue}
                              getCheckedElement={() => {
                                let found = false;
                                let elementPosition = 0;
                                for (
                                  let i = 0;
                                  i < categoryIdsToDelete.length;
                                  i += 1
                                ) {
                                  if (categoryIdsToDelete[i] === category.id) {
                                    found = true;
                                    elementPosition = i;
                                  }
                                }
                                if (found) {
                                  categoryIdsToDelete.splice(
                                    elementPosition,
                                    1
                                  );
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete - 1
                                  );
                                }
                                if (!found) {
                                  categoryIdsToDelete.push(category.id);
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete + 1
                                  );
                                }
                              }}
                            />
                          </div>
                          <div
                            className="w-4/12 text-black truncate capitalize"
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {}}
                            onClick={() => {
                              Router.push({
                                pathname:
                                  "/admin-portal/video-library/category/edit",
                                query: {
                                  categoryId: category.id,
                                },
                              });
                            }}
                          >
                            {category.name}
                          </div>
                          <div className="w-3/12">{category.video_count}</div>
                          <div className="w-3/12">
                            <Moment format="D/M/yy">
                              {category.date_added}
                            </Moment>
                          </div>
                          <div className="w-1/12">
                            <div className="flex  justify-between">
                              <div
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  Router.push({
                                    pathname:
                                      "/admin-portal/video-library/category/edit",
                                    query: {
                                      categoryId: category.id,
                                    },
                                  });
                                }}
                              >
                                <Edit />
                              </div>
                              <div
                                className={category.name==="no category"?"pointer-events-none cursor-not-allowed opacity-50":"pointer-events-auto cursor-pointer"}
                                tabIndex={0}
                                role="button"
                                onKeyDown={() => {}}
                                onClick={() => {
                                  setCategoryToDelete(category.id);
                                  setShowConfirmDelete(true);
                                }}
                              >
                                <Delete usage="Page" />
                              </div>
                            </div>
                          </div>
                        </div>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="tablet:hidden laptop:hidden desktop:hidden plasma:hidden ">
                  <div className="py-2  px-3 bg-[#f9fafb]  border-b rounded-t flex justify-between font-bold text-xs text-black900 ">
                    <div className="flex self-center gap-x-2">
                      <CheckBox
                        id={"checkAllVideosDesktop"}
                        checked={false}
                        getCheckedElement={setSelectAllCategories}
                        state="default"
                      />
                      <div className="self-center">CATEGORY</div>
                    </div>
                  </div>
                  {allCategories
                    .slice(
                      (currentPage - 1) * itemsPerPage,
                      currentPage * itemsPerPage
                    )
                    .map((eachCategory: any) => (
                      <div className="existingVideoCategories flex justify-between border py-2 px-3  underline ">
                        <div className="flex gap-x-2 self-center">
                          <div className={eachCategory.name==="no category"?"pointer-events-none cursor-not-allowed opacity-50":"pointer-events-auto cursor-pointer"}>
                            <CheckBox
                              id={eachCategory?.id?.toString()}
                              state="default"
                              checked={checkBoxValue}
                              getCheckedElement={() => {
                                let found = false;
                                let elementPosition = 0;
                                for (
                                  let i = 0;
                                  i < categoryIdsToDelete.length;
                                  i += 1
                                ) {
                                  if (
                                    categoryIdsToDelete[i] === eachCategory.id
                                  ) {
                                    found = true;
                                    elementPosition = i;
                                  }
                                }
                                if (found) {
                                  categoryIdsToDelete.splice(
                                    elementPosition,
                                    1
                                  );
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete - 1
                                  );
                                }
                                if (!found) {
                                  categoryIdsToDelete.push(eachCategory.id);
                                  setLengthOfVideoIdsToDelete(
                                    lengthOfVideoIdsToDelete + 1
                                  );
                                }
                              }}
                            />
                          </div>
                          <div className={eachCategory.name==="no category"?"pointer-events-none cursor-not-allowed opacity-50":"pointer-events-auto cursor-pointer"}>
                          <div
                            tabIndex={0}
                            role="button"
                            onKeyDown={() => {}}
                            onClick={() => {
                              setCategoryToDelete(eachCategory.id);
                              setSummaryModalToShow({
                                name: eachCategory.name,
                                videoCount: eachCategory.video_count,
                                dateAdded: eachCategory.date_added,
                                categoryId: eachCategory.id.toString(),
                              });
                              setShowVideoCategorySummaryModal(true);
                            }}
                            className="self-center text-primaryTwo500 truncate max-w-[200px] capitalize"
                          >
                            {eachCategory.name}
                          </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div
                id="numberOfVideoCategories"
                className="w-full text-center font-bold"
              >
                {allCategories.length} Categories
              </div>
              <div className="w-full flex gap-x-4 place-content-center">
                <Pagination
                  itemsPerPage={itemsPerPage}
                  currentPage={currentPage}
                  listOfItems={allCategories}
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
        <div className={showVideoCategorySummaryModal ? "" : "hidden"}>
          <Backdrop>
            <NewModal
              modalHeading={summaryModalToShow?.name || ""}
              showModal={showVideoCategorySummaryModal}
              setShowModal={setShowVideoCategorySummaryModal}
            >
              <div>
                <div className="px-4 space-y-4 pb-6">
                  <div className="flex gap-x-3 text-sm mt-3 font-normal text-black500">
                    <div className="self-center">No of videos:</div>
                    <div className="self-center text-base font-medium text-black800">
                      {summaryModalToShow?.videoCount}
                    </div>
                  </div>
                  <div className="flex gap-x-2 text-sm font-normal text-black500">
                    <div className="self-center">Date:</div>
                    <div className="self-center text-base font-medium text-black800">
                      <Moment format="D/M/yy">
                        {summaryModalToShow?.dateAdded}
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
                        variant="secondaryPrimaryTwo500"
                        width="full"
                        onClick={() => {
                          Router.push({
                            pathname:
                              "/admin-portal/video-library/category/edit",
                            query: {
                              categoryId: summaryModalToShow?.categoryId,
                            },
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
                      Are you sure you want to delete this video category?
                    </div>
                    <div>
                      All information related to this video category will also
                      be deleted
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
                        variant="primaryRed500"
                        onClick={() => {
                          setShowConfirmDelete(false);
                          if (token) {
                            deleteCategory(token, categoryToDelete).then(
                              (response: any) => {
                                if (response?.data?.code === 200) {
                                  setShowDeleteModal(true);
                                  setTimeout(() => {
                                    Router.reload();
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
                        Are you sure you want to delete these video categories?
                      </div>
                      <div>
                        All the video categories you have selected and all
                        information related to each video will also be deleted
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
                      <div>
                        <Button
                          variant="primaryRed500"
                          onClick={() => {
                            setShowConfirmBulkDelete(false);
                            if (checkBoxValue) {
                              for (
                                let i = 0;
                                i < allCategories.length;
                                i += 1
                              ) {
                                if (token !== undefined && token !== "") {
                                  deleteCategory(
                                    token,
                                    allCategories[i].id
                                  ).then((response: any) => {
                                    if (response?.data?.code === 200) {
                                      setShowDeleteModal(true);
                                      setTimeout(() => {
                                        Router.reload();
                                      }, 2000);
                                    }
                                  });
                                }
                              }
                              setTimeout(() => {
                                setShowDeleteModal(true);
                              }, 3000);
                            }
                            if (
                              !checkBoxValue &&
                              categoryIdsToDelete.length > 0
                            ) {
                              for (
                                let i = 0;
                                i < categoryIdsToDelete.length;
                                i += 1
                              ) {
                                if (token !== undefined && token !== "") {
                                  deleteCategory(
                                    token,
                                    categoryIdsToDelete[i]
                                  ).then((response: any) => {
                                    if (response?.data?.code === 200) {
                                      setShowDeleteModal(true);
                                      setTimeout(() => {
                                        Router.reload();
                                      }, 2000);
                                    }
                                  });
                                }
                              }
                              setTimeout(() => {
                                setShowDeleteModal(true);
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
          </div>

          {showCreateCategoryModal ? (
            <div>
              <Backdrop>
                <div
                  className="w-full h-full"
                  onClick={() => {
                    setShowCreateCategoryModal(false);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={() => {}}
                >
                  <NewModal
                    modalHeading="Create Category"
                    showModal={showCreateCategoryModal}
                    setShowModal={setShowCreateCategoryModal}
                  >
                    <div className="w-full phone:w-full space-y-6">
                      <div className="space-y-8 p-6 w-5/6 phone:w-full">
                        <CrestAgileInput
                          id="nameOfNewCategory"
                          textLimit={255}
                          label="Category Name"
                          placeholder="Enter name of category"
                          value={categoryName}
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
                              categoryName === ""
                                ? "pointer-events-none opacity-60"
                                : ""
                            }
                          >
                            <Button
                              id="saveNewCategoryButton"
                              width="full"
                              variant="primaryPrimaryTwo500"
                              onClick={() => {
                                if (token !== undefined) {
                                  createCategory(token, categoryName).then(
                                    (response: any) => {
                                      if (response?.data?.code === 201) {
                                        setShowCreateCategoryModal(false);
                                        setShowSavedModal(true);
                                        setTimeout(() => {
                                          setShowSavedModal(false);
                                          Router.reload();
                                        }, 2000);
                                      } else if (
                                        response?.data?.message ===
                                        "Trial Limit Excedded"
                                      ) {
                                        setShowTrialAccountUpgradeModal(true);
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
                              id="cancelNewCategoryButton"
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
                </div>
              </Backdrop>
            </div>
          ) : (
            ""
          )}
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
                    Failed to add new category{" "}
                  </div>
                </div>
              </Modal>
            ) : null}
          </div>
        </div>
        <div>
          {showTrialAccountUpgradeModal ? (
            <TrialAccountUpgradeModal
              isMobile={isMobile}
              closeButton={() => {
                setShowTrialAccountUpgradeModal(false);
                Router.push({
                  pathname: "/admin-portal/video-library/category",
                });
              }}
            />
          ) : null}
        </div>
      </div>
    </Navigation>
  );
}

export default Category;
