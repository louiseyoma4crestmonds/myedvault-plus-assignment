export function processFileSize(byteSize: number) {
  let fileSize = "";

  if (byteSize < 1000000) {
    const calculatedSize = byteSize / 1000;
    fileSize = `${calculatedSize.toString()}KB`;
  }

  if (byteSize > 1000000 && byteSize < 1000000000) {
    const calculatedSize = byteSize / 1000000;
    fileSize = `${calculatedSize.toString()}MB`;
  }

  if (byteSize >= 1000000000) {
    const calculatedSize = byteSize / 1000000000;
    fileSize = `${calculatedSize.toString()}GB`;
  }

  return fileSize;
}
