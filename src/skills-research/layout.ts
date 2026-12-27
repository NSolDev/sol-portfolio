
export type Point = { x: number; y: number; width: number; height: number };
export type Wire = { id: string; path: string; highlighted: boolean; cross: boolean };
export function connect(from: Point, to: Point): string {
  if (Math.abs(from.y - to.y) < Math.min(from.height, to.height) / 2) {
    const right = to.x > from.x;
    const x1 = right ? from.x + from.width : from.x;
    const x2 = right ? to.x : to.x + to.width;
    const y1 = from.y + from.height / 2;
    const y2 = to.y + to.height / 2;
    return `M ${x1} ${y1} C ${(x1+x2)/2} ${y1}, ${(x1+x2)/2} ${y2}, ${x2} ${y2}`;
  }
  const downward = to.y > from.y;
  const x1 = from.x + from.width / 2;
  const y1 = downward ? from.y + from.height : from.y;
  const x2 = to.x + to.width / 2;
  const y2 = downward ? to.y : to.y + to.height;
  const mid = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`;
}
