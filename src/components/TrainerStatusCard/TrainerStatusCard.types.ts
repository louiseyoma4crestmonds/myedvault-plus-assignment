export interface Stat {
  label: string;
  value: string;
  change: string;
  trend: "up" | "dwn" | "same";
  description: string;
  textColor: string;
  bgColor: string;
}

export interface Props {
  stats: Stat[];
  activeFilter: string;
  setActiveFilter: (value: string) => void;
}
