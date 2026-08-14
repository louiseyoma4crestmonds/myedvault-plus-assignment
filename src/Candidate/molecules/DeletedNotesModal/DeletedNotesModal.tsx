import Image from "next/image";
import { useState } from "react";
import Button from "src/Candidate/atoms/Button";
import NotesCheckbox from "src/Candidate/atoms/NotesCheckbox";
import styles from "./DeletedNotesModal.module.css";

type DeletedNotesModalProps = {
  setShowDeleteModal: (arg: any) => void;
  isMobile: boolean;
};

function DeletedNotesModal(props: DeletedNotesModalProps) {
  const { setShowDeleteModal, isMobile } = props;

  const [notesToBeDelected, setNotesToBeDeleted] = useState([]);
  /* eslint-disable @typescript-eslint/no-unused-vars */
  const [isDeletedNotesPresent, setIsDeletedNotesPresent] = useState(true);
  const [isNoteSelected, setIsNoteSelected] = useState(false);
  /* eslint-disable @typescript-eslint/no-unused-vars */

  const handleChange = (e: any) => {
    if (e.target.checked) {
      //   console.log("checkd", e.target.checked);
      setNotesToBeDeleted([...notesToBeDelected]);
    } else {
      console.log("unchecked");
      //   console.log("unchecked", e.target.value);
      //   setNotesToBeDeleted(notesToBeDelected.filter((e) => e !== e));
    }
  };

  return (
    <div>
      <div className="fixed  z-20  top-0 right-0 bottom-0 left-0  bg-black bg-opacity-50 flex justify-center items-center overflow-y-auto">
        <div className="bg-crest-white w-5/12 h-auto rounded pb-6 phone:w-full phone:mx-4  ">
          <div
            className={
              isMobile
                ? " flex justify-end px-4 mt-4 pb-4"
                : "flex justify-between items-center px-4 mt-4 pb-4 "
            }
          >
            {isMobile ? (
              ""
            ) : (
              <div
                className={
                  isDeletedNotesPresent
                    ? "text-lg font-bold text-[#FF352D]"
                    : "text-lg font-bold text-[#111928] "
                }
              >
                {isDeletedNotesPresent ? "Deleted Notes " : "Deleted Notes"}{" "}
                <span className="text-[#F37070] text-sm font-normal ">
                  {isDeletedNotesPresent ? "(5) " : ""}
                </span>
              </div>
            )}
            <div className="cursor-pointer">
              <Image
                src="/icons/closeButton.svg"
                width={18}
                height={18}
                onClick={() => setShowDeleteModal(false)}
                alt="closeBtn"
              />
            </div>
          </div>
          <hr />
          {isDeletedNotesPresent ? (
            <div>
              <div className="mx-5 mt-6 max-h-[350px] overflow-x-auto phone:max-h-[250px] ">
                <div className="bg-[#FAFAFA] px-5 py-4 rounded-md mt-3 phone:px-3 ">
                  <div className="flex gap-2 ">
                    <NotesCheckbox />
                    {/* <input
                      type="checkbox"
                      value={notesToBeDelected}
                      onChange={handleChange}
                    /> */}
                    <p className="font-bold text-xl phone:text-base ">
                      Note Title
                    </p>
                  </div>
                  <div className="text-base text-[#6B7280] ml-5 phone:text-sm">
                    If you’re looking for a deeper dive into design sprints, why
                    not take it up with the source? The Google Design Sprint Kit
                    is an
                  </div>
                </div>

                <div className="bg-[#FAFAFA] px-5 py-4 rounded-md mt-3 phone:px-3 ">
                  <div className="flex gap-2 ">
                    <input
                      type="checkbox"
                      className={styles.input}
                      value={notesToBeDelected}
                      onChange={handleChange}
                    />
                    <p className="font-bold text-xl phone:text-base ">
                      Note Title
                    </p>
                  </div>
                  <div className="text-base text-[#6B7280] ml-5 phone:text-sm ">
                    If you’re looking for a deeper dive into design sprints, why
                    not take it up with the source? The Google Design Sprint Kit
                    is an
                  </div>
                </div>

                <div className="bg-[#FAFAFA] px-5 py-4 rounded-md mt-3 phone:px-3 ">
                  <div className="flex gap-2 ">
                    <input
                      type="checkbox"
                      value={notesToBeDelected}
                      onChange={handleChange}
                    />
                    <p className="font-bold text-xl phone:text-base ">
                      Note Title
                    </p>
                  </div>
                  <div className="text-base text-[#6B7280] ml-5 phone:text-sm ">
                    If you’re looking for a deeper dive into design sprints, why
                    not take it up with the source? The Google Design Sprint Kit
                    is an
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 pb-6 mx-5 ">
                {" "}
                <Image
                  src="/icons/questionMark.svg"
                  width={25}
                  height={20}
                  alt="question Mark"
                />{" "}
                <span className="text-sm text-[#6B7280] ">
                  30 days till permanent removal.
                </span>{" "}
              </div>
              <hr />
              <div className="flex mt-10 gap-2 justify-end mx-5  ">
                <Button variant="primaryPrimaryTwo500">
                  {" "}
                  {isNoteSelected ? "Delete" : "Delete all"}{" "}
                </Button>

                <Button variant="secondaryPrimaryTwo500" width="large">
                  <span className="w-full text-center">
                    {isNoteSelected ? "Restore" : "Restore all"}
                  </span>
                </Button>
              </div>
            </div>
          ) : (
            <div className=" py-12 ">
              <div className="flex justify-center ">
                <Image
                  src="/icons/TrashIcon.svg"
                  width={isMobile ? "80" : "150"}
                  height={isMobile ? "70" : "100"}
                  alt="trash"
                />
              </div>
              <div className="flex justify-center text-[22px] phone:text-base ">
                You have NO deleted notes yet!
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DeletedNotesModal;
