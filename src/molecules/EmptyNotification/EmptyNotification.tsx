import React from "react";
import EmptyNotificationIcon from "@/atoms/EmptyNotificationIcon";
import EmptyNotificationTitle from "@/atoms/EmptyNotificationTitle";
import EmptyNotificationDescription from "@/atoms/EmptyNotificationDescription";

export default function EmptyNotification() {
  return (
    <div className="self-stretch flex-1 inline-flex flex-col justify-center items-center gap-3 py-20">
      <EmptyNotificationIcon />
      <div className="self-stretch flex flex-col justify-center items-center gap-1">
        <EmptyNotificationTitle />
        <EmptyNotificationDescription />
      </div>
    </div>
  );
}
