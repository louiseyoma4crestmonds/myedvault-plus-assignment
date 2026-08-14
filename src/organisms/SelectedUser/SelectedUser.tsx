import SelectedChatUser from "@/molecules/SelectedChatUser";
import { SelectedUserProps } from "./SelectedUser.types";

export default function SelectedUser({
  user,
  onStartNewChat,
}: SelectedUserProps): JSX.Element {
  return <SelectedChatUser user={user} onStartNewChat={onStartNewChat} />;
}
