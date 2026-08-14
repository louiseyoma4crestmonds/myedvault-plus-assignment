import { AssignmentPageTitleProps } from "./AssignmentPageTitle.types";

export default function AssignmentPageTitle({
  title,
  className,
}: AssignmentPageTitleProps): JSX.Element {
  return <b className={className}>{title}</b>;
}
