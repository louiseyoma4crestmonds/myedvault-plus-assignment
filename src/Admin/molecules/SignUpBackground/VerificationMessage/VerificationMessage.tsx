import { useEffect, useState } from "react";

export type VerificationMessageProps = {
  message: string;
  onClose: any;
  type: any;
};

function VerificationMessage(props: VerificationMessageProps): JSX.Element {
  const [visible, setVisible] = useState(true);
  const [countdown, setCountdown] = useState(5);

  const { message, onClose, type } = props;

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          setVisible(false);
          clearInterval(timer);
          onClose();
        }
        return prev - 1;
      });
    }, 1000);
  }, [onClose]);

  return (
    <div
      className={`fixed top-4 right-4 transform transition-transform duration-300 
            ${visible ? "translate-x-0" : "translate-x-full"}
        `}
    >
      <div
        className={`${
          type === "error"
            ? "bg-red-500/5 text-red-600 border-red-700"
            : "bg-green-500/5 text-green-600 border-green-700"
        } px-6 py-4 border rounded-xl shadow-lg
                flex items-center space-x-4`}
      >
        <span className="text-lg">
          {type === "error" ? "close cirle" : "check mark"}
        </span>
        <span>
          {message}
          <span className="text-red-600">({countdown}s)</span>
        </span>
      </div>
    </div>
  );
}

export default VerificationMessage;
