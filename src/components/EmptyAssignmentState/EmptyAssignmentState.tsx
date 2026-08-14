import Image from "next/image";

interface EmptyAssignmentStateProps {
  message?: string;
}

export default function EmptyAssignmentState({
  message = "You do not have any assignments not started",
}: EmptyAssignmentStateProps): JSX.Element {
  return (
    <div className="w-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center bg-white rounded-lg p-4 md:p-6">
      <div className="max-w-4xl w-full flex flex-col items-center justify-center gap-6 text-center">
        <div className="w-24 h-24 md:w-32 md:h-32 relative">
          <Image
            src="/icons/emptyassigmentstate.svg"
            alt="empty assignment state"
            width={128}
            height={129}
            className="w-full h-auto"
            priority
          />
        </div>
        <div className="w-full">
          <p className="text-lg md:text-xl lg:text-2xl text-neutral-600 font-medium leading-relaxed">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
