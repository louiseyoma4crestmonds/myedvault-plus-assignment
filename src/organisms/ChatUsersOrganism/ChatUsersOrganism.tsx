import ChatUsers from "@/molecules/ChatUsers";
import { ChatUsersOrganismProps } from "./ChatUsersOrganism.types";

export default function ChatUsersOrganism({
  onUserClick,
  searchQuery,
}: ChatUsersOrganismProps): JSX.Element {
  return <ChatUsers onUserClick={onUserClick} searchQuery={searchQuery} />;
}
