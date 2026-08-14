import { TimelineToggleContentProps } from "./TimelineToggleContent.types";

function TimelineToggleContent(props: TimelineToggleContentProps) {
  const { id, isToggle, children } = props;
  return <div>{isToggle === id ? <div> {children} </div> : ""}</div>;
}

export default TimelineToggleContent;
