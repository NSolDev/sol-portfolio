export function careerCapacity(width: number, height: number, columnGap: number, rowGap: number) {
  const columns = height < 520 ? 1 : Math.min(2, Math.max(1, Math.floor((width + columnGap) / (300 + columnGap))));
  const rows = Math.min(2, Math.max(1, Math.floor((height + rowGap) / (250 + rowGap))));
  return { columns, pageSize: columns * rows };
}
