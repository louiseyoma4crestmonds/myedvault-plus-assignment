interface StatusHistoryItemProps {
  from: string;
  to: string;
  fromColor: string; // Tailwind classes for bg/text
  toColor: string;
  date: string;
}

export default function StatusHistoryItem({
  from,
  to,
  fromColor,
  toColor,
  date,
}: StatusHistoryItemProps): JSX.Element {
  return (
    <div className="self-stretch flex my-4 flex-col justify-start items-start gap-1 pb-3 border-b border-neutral-100">
      <div className="self-stretch inline-flex justify-start items-center gap-1">
        <div className="text-neutral-700 text-sm font-normal leading-tight">
          Status change from
        </div>

        {/* From status */}
        <div
          className={`p-1 rounded flex justify-center items-center gap-2 ${fromColor}`}
        >
          <div className="text-[10px] font-medium">{from}</div>
        </div>

        <div className="text-neutral-700 text-sm font-normal leading-tight">
          to
        </div>

        {/* To status */}
        <div
          className={`p-1 rounded flex justify-center items-center gap-2 ${toColor}`}
        >
          <div className="text-[10px] font-medium">{to}</div>
        </div>
      </div>

      <div className="text-gray-500 text-xs font-normal leading-none">
        {date}
      </div>
    </div>
  );
}
