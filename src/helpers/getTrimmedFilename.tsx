const getTrimmedFilename = (filename: string): string => {
  const lastDotIndex = filename.lastIndexOf(".");

  // No extension case
  if (lastDotIndex === -1 || lastDotIndex === 0) {
    return filename.length > 20 ? `${filename.slice(0, 17)}...` : filename;
  }

  const name = filename.slice(0, lastDotIndex);
  const ext = filename.slice(lastDotIndex); // includes dot

  const maxTotalLength = 20;
  const ellipsis = "...";

  const allowedNameLength = maxTotalLength - ext.length - ellipsis.length;

  if (name.length > allowedNameLength) {
    return `${name.slice(0, allowedNameLength)}${ellipsis}${ext}`;
  }

  return `${name}${ext}`;
};

export default getTrimmedFilename;
