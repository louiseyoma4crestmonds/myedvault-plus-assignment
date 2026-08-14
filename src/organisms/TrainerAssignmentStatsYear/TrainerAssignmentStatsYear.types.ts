export interface Stat {
  label: string;
  value: string;
  change: string;
  trend: "up" | "dwn" | "same";
  description: string;
  textColor: string;
  bgColor: string;
}

export interface ApiStatsResponse {
  tenant_id: number;
  total_count: number;
  yearhly_stats: {
    current_year: {
      total: number;
      by_status: Record<string, number>;
    };
    last_year: {
      total: number;
      by_status: Record<string, number>;
    };
    difference: {
      absolute: number;
      percentage: number;
      direction: "up" | "down" | "same";
    };
    status_differences: Record<
      string,
      {
        absolute: number;
        percentage: number;
        direction: "up" | "down" | "same";
      }
    >;
  };
  meta: {
    current_year_start: string;
    last_year_start: string;
    year_start_day: string;
  };
}

export interface Props {
  activeFilter: string;
  setActiveFilter: (val: string) => void;
}
