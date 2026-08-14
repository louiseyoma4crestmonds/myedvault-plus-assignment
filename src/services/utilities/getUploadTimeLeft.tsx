export function getUploadTimeLeft(
  startTime: any,
  loaded: number,
  totalToLoad: number
) {
  const now = Date.now();
  const elapsedTime = (now - startTime) / 1000; // seconds

  const speed = loaded / elapsedTime; // bytes per second
  const remainingBytes = totalToLoad - loaded;
  const estimatedSecondsLeft = speed ? remainingBytes / speed : 0.1;

  const timeLeft = Math.round(estimatedSecondsLeft);

  console.log(
    "time leftjjjjjjjjjjjj:",
    elapsedTime,
    speed,
    remainingBytes,
    estimatedSecondsLeft
  );

  return timeLeft;
}
