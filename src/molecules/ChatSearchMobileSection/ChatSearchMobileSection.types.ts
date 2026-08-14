export type ChatSearchMobileSectionProps = {
  searchQuery: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClose: () => void;
  onClearSearch?: () => void;
  count: number;
};
