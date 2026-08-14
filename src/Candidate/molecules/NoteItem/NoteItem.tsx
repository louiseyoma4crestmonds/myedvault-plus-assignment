import React from "react";
import classnames from "classnames";

import { NoteItemProps } from "./NoteItem.types";

import styles from "./NoteItem.module.css";

export default function NoteItem(props: NoteItemProps) {
  const {
    id,
    title,
    summary,
    timestamp,
    viewCallback,
    deleteCallback,
    setCurrentId,
    taskId,
  } = props;

  const onViewClick = () => {
    viewCallback(id); // TODO: pass full note object to parent component
  };

  const onDeleteClick = () => {
    // console.log("trestinggggg",task_id)
    setCurrentId(id);
    deleteCallback(id, taskId); // TODO: pass full note object to parent component
  };

  return (
    <div className={styles.noteItemContainer}>
      <div
        className="mb-2 text-xl text-[#111928] truncate font-bold cursor-pointer phone:text-lg"
        role="button"
        tabIndex={0}
        onKeyDown={() => {}}
        onClick={() => onViewClick()}
      >
        {" "}
        {title}{" "}
      </div>
      <p className={styles.noteItemSummaryText}>{summary}</p>
      {/* <div className={styles.noteItemFooter}> */}
      <div className={styles.timeStamp}>
        Created {new Date(timestamp).toDateString()} {"- "}{" "}
        {new Date(timestamp).toLocaleTimeString()}
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={classnames({
            [styles.actionBtn]: true,
            [styles.actionBtnDelete]: true,
          })}
          onClick={() => onDeleteClick()}
        >
          Delete
        </button>
        <button
          type="button"
          className={classnames({
            [styles.actionBtn]: true,
            [styles.actionBtnView]: true,
          })}
          onClick={() => onViewClick()}
        >
          View
        </button>
      </div>
      {/* </div> */}
    </div>
  );
}
