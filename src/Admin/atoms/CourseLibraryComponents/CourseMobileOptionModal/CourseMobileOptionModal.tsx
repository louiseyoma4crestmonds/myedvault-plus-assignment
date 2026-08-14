import React, { useRef } from "react";
import Moment from "react-moment";
import { useOnClickOutside } from "usehooks-ts";
import Backdrop from "@/admin/molecules/Backdrop";
import SettingIcon from "../../Icons/SettingsIcon";
import EditIcon from "../../Icons/EditIcon";
import ViewIcon from "../../Icons/ViewIcon";
import styles from "./CourseMobileOptionModal.module.css";

type CourseMobileOptionModalProps = {
  showModal: (arg: boolean) => void;
  title: string;
  group: string;
  dateAdded: string;
  module: number;
  actionCallBack: (arg: string) => void;
};

function CourseMobileOptionModal(
  props: CourseMobileOptionModalProps
): JSX.Element {
  const { showModal, title, group, dateAdded, module, actionCallBack } = props;

  const outerFrame = useRef<HTMLDivElement>(null);
  useOnClickOutside(outerFrame, () => {
    showModal(false);
  });

  return (
    <Backdrop>
      <div className={styles.frame} ref={outerFrame}>
        <div className={styles.titleArea}>
          <div className="w-[85%] h-full text-[#262626] leading-[150%] text-[24px] font.semibold line-clamp-2 py-2">
            {title}
          </div>
          <div className="w-[10%] h-full flex justify-end">
            <span
              className="w-[24px] h-[24px]"
              onClick={() => {
                showModal(false);
              }}
              tabIndex={0}
              role="button"
              onKeyDown={() => {}}
            >
              <img
                src="/icons/close-circle.svg"
                width={24}
                height={24}
                alt="close button"
              />
            </span>
          </div>
        </div>

        <div className="w-full flex items-center gap-x-2">
          <span className="text-[14px] text-[#7B7B7B]">User Group:</span>
          <span className="text-[16px] text-[#262626] font-semibold">
            {group}
          </span>
        </div>
        <div className="w-full flex items-center gap-x-2">
          <span className="text-[14px] text-[#7B7B7B]">No of Modules:</span>
          <span className="text-[16px] text-[#262626] font-semibold">
            {module}
          </span>
        </div>
        <div className="w-full flex items-center gap-x-2">
          <span className="text-[14px] text-[#7B7B7B]">Date Added:</span>
          <span className="text-[16px] text-[#262626] font-semibold ">
            <Moment format="D/M/yy">{dateAdded}</Moment>
          </span>
        </div>

        <div className="w-full border-b-[1px] border-[#F0F0F0]" />

        <div className={styles.controlArea}>
          <div
            className="w-[40px] h-[40px] cursor-pointer border-[1px] border-[#F0F0F0] flex items-center justify-center"
            onClick={() => {
              actionCallBack("delete");
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
          >
            <img
              src="/icons/trash-red.svg "
              className="w-[16px] h-[16px] "
              alt=""
            />
          </div>

          <div className="h-[40px] w-[1px] border-r-[1px] border-[#F0F0F0]" />

          <div
            className="w-[40px] h-[40px] cursor-pointer flex items-center justify-center border-[1px] border-[#F0F0F0]"
            onClick={() => {
              actionCallBack("setting");
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
          >
            <SettingIcon />
          </div>
          <div
            className="w-[40px] h-[40px] cursor-pointer flex items-center justify-center border-[1px] border-[#F0F0F0]"
            onClick={() => {
              actionCallBack("edit");
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
          >
            <EditIcon />
          </div>
          <div
            className="w-[120px] h-[40px] cursor-pointer  flex gap-x-2 items-center rounded-[4px] justify-center border-[1px] border-[#4856DD]"
            onClick={() => {
              actionCallBack("view");
            }}
            tabIndex={0}
            role="button"
            onKeyDown={() => {}}
          >
            <ViewIcon />
            <span className="text-[14px] text-[#4856DD]">View</span>
          </div>
        </div>
      </div>
    </Backdrop>
  );
}

export default CourseMobileOptionModal;
