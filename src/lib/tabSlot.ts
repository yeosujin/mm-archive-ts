/**
 * 손가락 x 좌표 → 탭 바의 알약 위치. 칸 단위 소수이고 0 ~ count-1 로 제한한다.
 * 칸 i의 중심이 정확히 i이다 (칸 중심 위에서 알약이 그 탭과 겹친다).
 * @param left  첫 칸의 왼쪽 끝 x
 * @param slotWidth  한 칸의 너비
 */
export function slotPosition(clientX: number, left: number, slotWidth: number, count: number): number {
  const pos = (clientX - left) / slotWidth - 0.5;
  return Math.min(count - 1, Math.max(0, pos));
}
