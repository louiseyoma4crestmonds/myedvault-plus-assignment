export const formatChatTime = (dateString: string): string => {
  if (!dateString) return "";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "Just Now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? "min" : "mins"} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? "hr" : "hrs"} ago`;
  }

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayName = days[date.getDay()];
  const dateNum = date.getDate();
  return `${dayName}, ${dateNum}`;
};

export const formatTo12Hour = (timeString: string): string => {
  if (!timeString) return "";
  const raw = String(timeString).trim();

  const possibleDate = new Date(raw);
  if (!Number.isNaN(possibleDate.getTime())) {
    return possibleDate.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  }

  const match = raw.match(/^(\d{1,2}):(\d{2})(?:\s*([APap][Mm]))?$/);
  if (!match) return raw;

  let hour = parseInt(match[1], 10);
  const minute = match[2];
  const suffix = match[3] ? match[3].toUpperCase() : hour < 12 ? "AM" : "PM";
  hour = hour % 12 || 12;
  return `${hour}:${minute} ${suffix}`;
};

export const formatNotificationDate = (dateString: string): string => {
  if (!dateString) return "";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return "just now";
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} ${diffInMinutes === 1 ? "min" : "mins"} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? "hr" : "hrs"} ago`;
  }

  if (diffInHours < 48) {
    return "1 day ago";
  }

  // For older dates, use "42 may, 2026" format (Day Month, Year)
  const day = date.getDate();
  const month = date
    .toLocaleString("default", { month: "short" })
    .toLowerCase();
  const year = date.getFullYear();

  return `${day} ${month}, ${year}`;
};
