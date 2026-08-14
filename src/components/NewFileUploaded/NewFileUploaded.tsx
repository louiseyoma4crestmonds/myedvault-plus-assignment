interface NewFileUploadedProps {
  text?: string;
  textColor?: string;
  bgColor?: string;
  textSize?: string;
  paddingX?: string;
  paddingY?: string;
  rounded?: string;
  className?: string;
}

export default function NewFileUploaded({
  text = "New",
  textColor = "text-blue-500",
  bgColor = "bg-blue-200",
  textSize = "text-[6px]",
  paddingX = "px-2",
  paddingY = "py-[1.50px]",
  rounded = "rounded-2xl",
  className = "",
}: NewFileUploadedProps): JSX.Element {
  return (
    <div
      className={`${paddingX} ${paddingY} ${bgColor} ${rounded} inline-flex justify-center items-center gap-2 ${className}`}
    >
      <div
        className={`text-center justify-center ${textColor} ${textSize} font-normal`}
      >
        {text}
      </div>
    </div>
  );
}
