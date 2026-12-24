const SIZE_UNITS = ["B", "KB", "MB", "GB", "TB", "PB", "EB"];

/** 从 ed2k 链接中提取文件大小 (字节), 解析失败时返回 null */
export function parseEd2kFileSize(url: string): number | null {
  const parts = url.trim().split("|");
  if (parts.length < 5) return null;
  if (!/^ed2k:\/\/$/i.test(parts[0]) || parts[1].toLowerCase() !== "file") return null;

  const rawSize = parts[3];
  if (!/^\d+$/.test(rawSize)) return null;

  const size = Number(rawSize);
  return Number.isSafeInteger(size) ? size : null;
}

/** 把字节数换算成人类可读的文件大小, 如 734003200 -> "700 MB" */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;

  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < SIZE_UNITS.length - 1) {
    value /= 1024;
    unit += 1;
  }
  const decimals = value >= 100 ? 0 : value >= 10 ? 1 : 2;
  return `${Number(value.toFixed(decimals))} ${SIZE_UNITS[unit]}`;
}
