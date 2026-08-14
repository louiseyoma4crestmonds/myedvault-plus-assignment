export function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const sec = Math.floor(totalSeconds % 60);

  const paddedHours = hours.toString().padStart(2, "0");
  const paddedMinutes = minutes.toString().padStart(2, "0");
  const paddedSeconds = sec.toString().padStart(2, "0");

  return `${paddedHours}:${paddedMinutes}:${paddedSeconds}`;
}

export function calcDaysLeft(targetIso: string) {
  try {
    const target = new Date(targetIso);
    if (Number.isNaN(target.getTime())) return null;
    const now = Date.now();
    const diffMs = target.getTime() - now;
    const days = diffMs / (1000 * 60 * 60 * 24);
    return days;
  } catch (e) {
    return null;
  }
}
