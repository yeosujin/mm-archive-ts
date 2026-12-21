import { describe, expect, it } from 'vitest';
import { slotPosition } from './tabSlot';

describe('slotPosition', () => {
  // 칸 5개, 너비 60, 왼쪽 끝 10 → 칸 중심은 40, 100, 160, 220, 280
  it('칸 중심 위에서는 그 칸의 번호', () => {
    expect(slotPosition(40, 10, 60, 5)).toBe(0);
    expect(slotPosition(160, 10, 60, 5)).toBe(2);
    expect(slotPosition(280, 10, 60, 5)).toBe(4);
  });

  it('칸 사이에서는 소수로 따라간다', () => {
    expect(slotPosition(130, 10, 60, 5)).toBe(1.5);
  });

  it('양 끝 밖으로는 나가지 않는다', () => {
    expect(slotPosition(-50, 10, 60, 5)).toBe(0);
    expect(slotPosition(999, 10, 60, 5)).toBe(4);
  });
});
