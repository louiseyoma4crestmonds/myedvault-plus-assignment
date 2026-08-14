import Image from "next/image";
import React from "react";

import { UploadFieldModuleProps } from "./UploadFileModule.types";

export default function UploadFieldModule({
  containerClassName,
  titleClassName,
  uploadAreaClassName,
  uploadBoxClassName,
  maxFileSizeClassName,
  browseButtonClassName,

  iconSrc,
  iconWidth,
  iconHeight,
  iconAlt,

  mainText,
  subText,
  fileTypesText,
  maxFileSizeText,

  onFileChange,
  accept,

  handleBrowseClick,

  ButtonComponent,
}: UploadFieldModuleProps): JSX.Element {
  return (
    <div className={containerClassName}>
      <div className={titleClassName}>Upload File (Optional)</div>
      <div className={uploadAreaClassName}>
        <label
          htmlFor="file-upload"
          className={`${uploadBoxClassName} cursor-pointer flex flex-col items-center justify-center gap-2 text-center`}
        >
          <Image
            src={iconSrc}
            width={iconWidth}
            height={iconHeight}
            alt={iconAlt}
          />
          <div className="leading-snug">
            {mainText} {subText}
          </div>
          <div className="text-xs text-gray-600">
            {fileTypesText}{" "}
            <b className={maxFileSizeClassName}>{maxFileSizeText}</b>
          </div>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={onFileChange}
            accept={accept}
          />
        </label>

        {/* Browse Button */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleBrowseClick?.()}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && handleBrowseClick) {
              handleBrowseClick();
            }
          }}
          className={browseButtonClassName}
        >
          <ButtonComponent
            imageSrc="/icons/search-normal.svg"
            imageAlt="Search Icon"
            label="Browse File"
            className={browseButtonClassName}
          />
        </div>
      </div>
    </div>
  );
}
