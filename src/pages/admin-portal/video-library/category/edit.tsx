import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Router, { useRouter } from "next/router";
// import Script from "next/script";
import Button from "src/Admin/atoms/Button";
import CrestAgileInput from "src/Admin/atoms/CrestAgileInput";
import ButtonText from "src/SharedComponents/atoms/ButtonText";
import Navigation from "src/Admin/organisms/Navigation";
import {
  getCategory,
  updateCategory,
  getCategoryVideos,
  deleteCategory,
} from "src/pages/api/videos/admin";
import Modal from "src/Candidate/molecules/Modal";
import Delete from "@/sharedComponents/atoms/delete";
import WarningSign from "src/Candidate/atoms/Icons/WarningSign";
import ProcessSuccessfulModal from "@/admin/atoms/ProcessSuccessfulModal";
import LoadingSpinner from "src/Candidate/atoms/LoadingSpinner";
// import { tawkLink } from "src/services/connection";

function CategoryDetails(): JSX.Element {
  const router = useRouter();
  const categoryId = router.query.categoryId;
  const { data: session } = useSession();
  const token =
    session?.user?.user?.token?.token?.userData?.data[0]?.token ?? "";
  const [categoryTitle, setCategoryTitle] = useState<string>("");
  const [videos, setVideos] = useState([""]);
  const [showConfirmDelete, setShowConfirmDelete] = useState<boolean>(false);
  const [showSavedModal, setShowSavedModal] = useState<boolean>(false);
  const [showSaveFailed, setShowSaveFailed] = useState<boolean>(false);
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [showLoading, setShowLoading] = useState<boolean>(false);

  useEffect(() => {
    if (router.query.categoryId && token !== "") {
      getCategory(token, router.query.categoryId).then((response: any) => {
        try {
          setCategoryTitle(response?.data?.data[0].name);
        } catch (error) {
          router.push({
            pathname: "/admin-portal/video-library/category",
          });
        }
      });
    }
  }, [token, categoryId]);

  useEffect(() => {
    if (token !== undefined) {
      getCategoryVideos(token, categoryId).then((response: any) => {
        if (response?.status === 200) {
          setVideos(response.data.data);
        }
      });
    }
  }, [token, categoryTitle]);

  const subNavigationItems: any = ["videos", "category"];
  const breadCrumbs: any = ["Home", "Video Library", "Category", "Edit"];

  const handleSaveCategory = async () => {
    setShowLoading(true);
    await updateCategory(token, {
      categoryId,
      categoryTitle,
    }).then((response: any) => {
      if (response?.data?.code === 201) {
        setShowLoading(false);
        setShowSavedModal(true);
        setTimeout(() => {
          setShowSavedModal(false);
        }, 2000);
      } else {
        setShowSaveFailed(true);
        setTimeout(() => {
          setShowSaveFailed(false);
        }, 3000);
      }
    });
  };

  return (
    <Navigation
      activeNavigationPaneItem={"video-library"}
      subNavigationPaneItems={subNavigationItems}
      subNavigationPaneActiveItem="category"
      breadCrumbs={breadCrumbs}
      title="Edit Video Category - Admin"
    >
      <div className="w-full h-screen bg-white200 h-[calc(100vh-120px)] px-4 phone:h-[calc(100vh-180px)] overflow-y-scroll no-scrollbar">
        {/* <Script strategy="lazyOnload" src={tawkLink} /> */}
        <div className="w-full h-auto space-y-6">
          <div className="pt-4 font-bold text-xl">{categoryTitle}</div>
          <div className=" bg-white h-auto rounded-lg">
            <div className="bg-white200 space-y-6">
              <div className=" bg-white h-auto  rounded-lg pb-8">
                <div className="w-full h-auto p-4 flex place-content-center">
                  <div className="w-full h-full px-4 py-2 self-center  bg-white200 rounded-lg text-base text-white900 font-bold">
                    Category
                  </div>
                </div>
                <div className="space-y-4 px-4 tablet:w-10/12 laptop:w-10/12 desktop:w-10/12 plasma:w-10/12">
                  <CrestAgileInput
                    textLimit={255}
                    label="Category Name"
                    value={categoryTitle}
                    placeholder={categoryTitle}
                    getInputedValue={setCategoryTitle}
                    variant="text"
                    width="full"
                    height="small"
                  />
                </div>
              </div>
              <div className="bg-white h-auto rounded-lg pb-8">
                <div className="w-full h-auto p-4 flex place-content-center">
                  <div className="w-full h-full px-4 py-2 self-center  bg-white200 rounded-lg text-base text-white900 font-bold">
                    Videos {"(" + videos.length + ")"}
                  </div>
                </div>
                <div className="space-y-4">
                  {videos.map((video: any) => (
                    <div className="h-auto py-3 mx-4 border rounded px-8 phone:px-4 phone:gap-y-3 flex phone:flex-col tablet:justify-between laptop:justify-between desktop:justify-between plasma:justify-between text-base font-medium">
                      <div className="laptop:self-center desktop:self-center plasma:self-center tablet:self-center">
                        {video.title}
                      </div>
                      <div className="text-white laptop:self-center desktop:self-center plasma:self-center tablet:self-center">
                        <span className="text-white">Size:</span>
                        <span className="pl-2">200MB</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="w-full space-y-2 hidden phone:inline-block flex  phone:flex-col">
                <div>
                  <button type="submit" className="w-full">
                    <Button
                      variant="primaryPrimaryTwo500"
                      width="full"
                      onClick={handleSaveCategory}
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
                      Router.reload();
                    }}
                  >
                    <ButtonText>Discard changes</ButtonText>
                  </Button>
                </div>
                <div>
                  <Button
                    onClick={() => {
                      setShowConfirmDelete(true);
                    }}
                    variant="secondaryRed500"
                    width="full"
                  >
                    <ButtonText>Delete</ButtonText>
                  </Button>
                </div>
              </div>
              <div className="w-full mt-5 pb-8 space-y-2 visible phone:hidden flex   justify-between">
                <div className="self-center">
                  <Button
                    onClick={() => {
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
                        router.reload();
                      }}
                    >
                      <ButtonText>Discard changes</ButtonText>
                    </Button>
                  </div>
                  <div>
                    <button type="submit" className="w-full">
                      <Button
                        variant="primaryBlue500"
                        width="full"
                        onClick={handleSaveCategory}
                      >
                        <ButtonText>Save changes</ButtonText>
                      </Button>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modals for the page */}
          {showLoading ? <LoadingSpinner /> : null}
          <div className="w-full">
            {showSavedModal ? (
              <ProcessSuccessfulModal
                closeModal={() => {
                  setShowSavedModal(false);
                }}
                action="Saved"
              />
            ) : null}
            {showDeleteModal ? (
              <ProcessSuccessfulModal
                closeModal={() => {
                  setShowDeleteModal(false);
                }}
                action="Deleted"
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
                    Failed to edit category
                  </div>
                </div>
              </Modal>
            ) : null}
          </div>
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
                      All video related to this category will not be categorized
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
                          if (token) {
                            deleteCategory(token, categoryId).then(
                              (response: any) => {
                                if (response?.data?.code === 200) {
                                  setShowConfirmDelete(false);
                                  setShowDeleteModal(true);
                                  setTimeout(() => {
                                    router.push({
                                      pathname:
                                        "/admin-portal/video-library/category",
                                    });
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
        </div>
      </div>
    </Navigation>
  );
}

export default CategoryDetails;
