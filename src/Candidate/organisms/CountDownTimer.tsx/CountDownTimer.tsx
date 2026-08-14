import React, { useEffect, useState } from "react";
// import styles from "./CountDownTimer.module.css";
import { CountDownTimerProps } from "./CountDownTimer.types";

function CountDownTimer(props: CountDownTimerProps): JSX.Element {
  const { targetDate } = props;
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    const timeLeft = {};

    if (difference > 0) {
      setDays(Math.floor(difference / (1000 * 60 * 60 * 24)));
      setHours(Math.floor((difference / (1000 * 60 * 60)) % 24));
      setMinutes(Math.floor((difference / 1000 / 60) % 60));
      setSeconds(Math.floor((difference / 1000) % 60));
    }

    return timeLeft;
  };

  useEffect(() => {
    setTimeout(() => {
      calculateTimeLeft();
    }, 1000);
  });

  return (
    <div className="flex gap-x-1.5 text-center text-xl font-bold text-white relative inset-y-1/3">
      <div>
        <div>{days}</div>
        <div>Days</div>
      </div>
      <div>:</div>
      <div>
        <div>{hours}</div>
        <div>Hours</div>
      </div>
      <div>:</div>
      <div>
        <div>{minutes}</div>
        <div>Minutes</div>
      </div>
      <div>:</div>
      <div>
        <div>{seconds}</div>
        <div>Seconds</div>
      </div>
    </div>
  );
}
export default CountDownTimer;
