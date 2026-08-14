export const getActionStatus = (is_action_needed?: boolean) => {
  if (is_action_needed) {
    return {
      statusText: "Action Required",
      bgColor: "bg-red-100",
      textColor: "text-red-600",
      iconSrc: "/icons/danger.svg",
    };
  }

  return {
    statusText: "Action Completed",
    bgColor: "bg-green-100",
    textColor: "text-green-600",
    iconSrc: "/icons/tick-circle.svg",
  };
};
