import Image from "next/image";
import { LoadingSpinnerProps } from "./LoadingSpinner.types";

function LoadingSpinner({
  size = 64,
  minHeight = "200px",
  className = "",
}: LoadingSpinnerProps) {
  return (
    <div
      className={`flex justify-center items-center w-full ${className}`}
      style={{ minHeight }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <Image
          src="/icons/loading.gif"
          alt="Loading..."
          width={size}
          height={size}
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}

export default LoadingSpinner;
