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
  weekly_stats: {
    current_week: {
      total: number;
      by_status: Record<string, number>;
    };
    last_week: {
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
    current_week_start: string;
    last_week_start: string;
    week_start_day: string;
  };
}

export interface Props {
  activeFilter: string;
  setActiveFilter: (val: string) => void;
}
