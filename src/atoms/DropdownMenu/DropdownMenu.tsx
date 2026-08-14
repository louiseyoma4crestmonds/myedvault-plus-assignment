import React from "react";
import { DropdownMenuProps } from "./DropdownMenu.types";

export function DropdownMenu({
  items,
  activeValue,
  onSelect,
  className = "",
  itemClassName = "",
  testIdPrefix = "dropdown-option",
}: DropdownMenuProps) {
  return (
    <div
      className={`absolute z-[99999] mt-0.5 right-0 w-[180px] bg-white border border-[#dedede] rounded shadow-md text-xs text-[#262626] max-h-40 overflow-y-auto ${className}`}
      style={{
        scrollbarWidth: "thin",
        scrollbarColor: "#c1c1c1 #f1f1f1",
      }}
    >
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-hide::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        .scrollbar-hide::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 3px;
        }
        .scrollbar-hide::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>
      {items
        .filter((item) => item.value !== activeValue)
        .map((item, idx, arr) => (
          <div
            key={item.value}
            onClick={() => onSelect(item.value)}
            onKeyDown={(e) => e.key === "Enter" && onSelect(item.value)}
            role="button"
            tabIndex={0}
            data-cy={`${testIdPrefix}-${item.value.toLowerCase()}`}
            className={`px-4 py-3 hover:bg-gray-100 cursor-pointer ${idx !== arr.length - 1 ? "border-b border-gray-200" : ""} ${itemClassName}`}
          >
            <span className="whitespace-nowrap">{item.label}</span>
          </div>
        ))}
    </div>
  );
}

export default DropdownMenu;
