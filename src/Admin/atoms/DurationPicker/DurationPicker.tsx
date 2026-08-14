import { useState } from "react";

import styles from "./DurationPicker.module.css";
import ToolTip from "../ToolTip";

type DurationPickerProps = {
  setDuration: (arg: any) => void;
  duration: string;
  name: string;
  id?: string;
  addToolTip?: boolean;
  toolTipTitle?: string;
  toolTipContent?: string;
};

function DurationPicker(props: DurationPickerProps): JSX.Element {
  const {
    setDuration,
    duration,
    name,
    id,
    addToolTip,
    toolTipTitle,
    toolTipContent,
  } = props;

  // console.log("DURATIONNNNNN", duration);

  const durationSplit = duration === undefined ? ":" : duration.split(":");

  console.log("durationSplit", durationSplit);

  const [hourValue, setHourValue] = useState(
    durationSplit.length > 1 ? durationSplit[0] : "00"
  );
  const [minuteValue, setMinuteValue] = useState(
    durationSplit.length > 1 ? durationSplit[1] : "00"
  );
  const [secondValue, setSecondValue] = useState(
    durationSplit.length > 1 ? durationSplit[2] : "00"
  );

  // useEffect(()=>{
  //     setHourValue(durationSplit[0])
  //     setMinuteValue(durationSplit[1])
  //     setSecondValue(durationSplit[2])
  // },[durationSplit])

  const handleHourFocus = () => {
    if (hourValue === "00") {
      setHourValue("");
    }
  };

  const handleHourChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (e.target.value.length >= 2) {
      const nextInput = document.getElementById(`${name}minuteValue`);
      if (nextInput) {
        nextInput.focus();
      }
    }
    if (value.length > 2) {
      value = value.slice(0, 2);
    }
    // if(value && Number(value)>){
    //   value = "59";
    // }
    setHourValue(value);
    setDuration(`${value}:${minuteValue}:${secondValue}`);
    localStorage.setItem(
      "tempDuration",
      `${value}:${minuteValue}:${secondValue}`
    );
  };

  const handleHourBlur = () => {
    if (!hourValue) {
      setHourValue("00");
    }
  };

  const handleMinuteFocus = () => {
    if (minuteValue === "00") {
      setMinuteValue("");
    }
  };

  const handleMinuteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (e.target.value.length >= 2) {
      const nextInput = document.getElementById(`${name}secondValue`);
      if (nextInput) {
        nextInput.focus();
      }
    }
    if (value.length > 2) {
      value = value.slice(0, 2);
    }
    if (value && Number(value) > 59) {
      value = "59";
    }
    setMinuteValue(value);
    setDuration(`${hourValue}:${value}:${secondValue}`);
    localStorage.setItem(
      "tempDuration",
      `${hourValue}:${value}:${secondValue}`
    );
  };

  const handleMinuteBlur = () => {
    if (!minuteValue) {
      setMinuteValue("00");
    }
  };

  const handleSecondFocus = () => {
    if (secondValue === "00") {
      setSecondValue("");
    }
  };

  const handleSecondChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 2) {
      value = value.slice(0, 2);
    }
    if (value && Number(value) > 59) {
      value = "59";
    }
    setSecondValue(value);
    setDuration(`${hourValue}:${minuteValue}:${value}`);
    localStorage.setItem(
      "tempDuration",
      `${hourValue}:${minuteValue}:${value}`
    );
  };

  const handleSecondsBlur = () => {
    if (!secondValue) {
      setSecondValue("00");
    }
  };

  return (
    <div className="w-full " id={id}>
      <div>
        <span className="text-[#262626] font-medium text-[16px]">Duration</span>{" "}
        <span className="text-[#7B7B7B]">(hh:mm:ss)</span>
        <span className="text-red-500"> *</span>
      </div>
      <div className="w-full relative h-11  border border-[#C2C2C2] rounded-[4px] flex px-4 items-center gap-x-2">
        <input
          type="text"
          value={hourValue}
          onFocus={handleHourFocus}
          onChange={handleHourChange}
          onBlur={handleHourBlur}
          maxLength={2}
          // value={durationSplit.length > 1 ? hourValue : "00"}

          // onChange={(event) => {
          //   if (event.target.value.length >= 2) {
          //     const nextInput = document.getElementById(`${name}minuteValue`);
          //     if (nextInput) {
          //       nextInput.focus();
          //     }
          //   }

          //   if (event.target.value.length <= 2) {
          //     const re = /^\d*\.?\d*$/;
          //     if (event.target.value === "undefined") {
          //       setHourValue("");
          //       setDuration(`00:${minuteValue}:${secondValue}`);
          //     } else if (re.test(event.target.value)) {
          //       setHourValue(event.target.value);
          //       setDuration(
          //         `${event.target.value}:${minuteValue}:${secondValue}`
          //       );
          //     }
          //   }
          // }}
          // // onFocus={handleFocus}

          className={styles.durationPicker}
          id={`${name}hourValue`}
        />
        <span>:</span>
        <input
          type="text"
          value={minuteValue}
          onFocus={handleMinuteFocus}
          onChange={handleMinuteChange}
          onBlur={handleMinuteBlur}
          maxLength={2}
          // value={durationSplit.length > 1 ? minuteValue : "00"}
          // onChange={(event) => {
          //   if (event.target.value.length >= 2) {
          //     const nextInput = document.getElementById(`${name}secondValue`);
          //     if (nextInput) {
          //       nextInput.focus();
          //     }
          //   }

          //   if (event.target.value.length <= 2) {
          //     const re = /^\d*\.?\d*$/;
          //     if (event.target.value === "undefined") {
          //       setMinuteValue("00");
          //       setDuration(`${hourValue}:00:${secondValue}`);
          //     } else if (
          //       re.test(event.target.value) &&
          //       Number(event.target.value) > 59
          //     ) {
          //       setMinuteValue("59");
          //       setDuration(
          //         `${hourValue}:${minuteValue}:${event.target.value}`
          //       );
          //     } else if (re.test(event.target.value)) {
          //       setMinuteValue(event.target.value);
          //       setDuration(
          //         `${hourValue}:${event.target.value}:${secondValue}`
          //       );
          //     }
          //   }
          // }}
          id={`${name}minuteValue`}
          className={styles.durationPicker}
        />
        <span>:</span>
        <input
          type="text"
          value={secondValue}
          onFocus={handleSecondFocus}
          onChange={handleSecondChange}
          onBlur={handleSecondsBlur}
          maxLength={2}
          // value={durationSplit.length > 1 ? secondValue : "00"}
          // onChange={(event) => {
          //   if (event.target.value.length <= 2) {
          //     const re = /^\d*\.?\d*$/;
          //     if (event.target.value === "undefined") {
          //       setSecondValue("00");
          //       setDuration(`${hourValue}:${minuteValue}:00`);
          //     } else if (
          //       re.test(event.target.value) &&
          //       Number(event.target.value) > 59
          //     ) {
          //       setSecondValue("59");
          //       setDuration(
          //         `${hourValue}:${minuteValue}:${event.target.value}`
          //       );
          //     } else if (re.test(event.target.value)) {
          //       setSecondValue(event.target.value);
          //       setDuration(
          //         `${hourValue}:${minuteValue}:${event.target.value}`
          //       );
          //     }
          //   }
          // }}
          className={styles.durationPicker}
          id={`${name}secondValue`}
        />

        {addToolTip && (
          <div className="absolute right-3 top-[55%] -translate-y-1/2">
            <ToolTip
              content={
                <div className="w-full flex flex-col justify-center">
                  <p className="font-medium">{toolTipTitle}</p>
                  <p className="mt-1 text-gray-600 ">{toolTipContent}</p>
                </div>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default DurationPicker;
