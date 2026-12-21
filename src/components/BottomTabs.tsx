import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import { HomeIcon, MomentIcon, PostIcon, ChatIcon, CalendarIcon } from './Icons';
import { isUnder } from '../lib/isUnder';
import { slotPosition } from '../lib/tabSlot';

// 하단 탭. 사진·글은 한 탭이고 그 안에서 상단 탭(SUB_TABS)으로 나뉜다
const TABS = [
  { to: '/', label: '홈', Icon: HomeIcon, match: ['/'], preload: undefined },
  { to: '/videos', label: '모먼트', Icon: MomentIcon, match: ['/videos', '/moments'], preload: () => import('../pages/Videos') },
  { to: '/photos', label: '사진·글', Icon: PostIcon, match: ['/photos', '/posts'], preload: () => import('../pages/Photos') },
  { to: '/episodes', label: '에피소드', Icon: ChatIcon, match: ['/episodes'], preload: () => import('../pages/Episodes') },
  { to: '/calendar', label: '캘린더', Icon: CalendarIcon, match: ['/calendar'], preload: () => import('../pages/Calendar') },
];

const DRAG_START_PX = 8; // 이만큼 움직여야 드래그로 본다 (그 전은 그냥 탭 누르기)

/**
 * 하단 탭 바. 선택 표시(알약)가 탭 사이를 미끄러지듯 이동하고,
 * 바를 누른 채 좌우로 밀면 알약이 손가락을 따라가다 손을 떼면 그 탭으로 이동한다.
 */
export default function BottomTabs() {
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef<HTMLElement>(null);
  const dragRef = useRef<{ startX: number; moved: boolean } | null>(null);
  // 드래그 중인 알약 위치(탭 칸 단위, 소수). 드래그가 아니면 null
  const [dragPos, setDragPos] = useState<number | null>(null);

  const activeIndex = TABS.findIndex(tab => tab.match.some(base => isUnder(location.pathname, base)));
  const shownIndex = dragPos === null ? activeIndex : Math.round(dragPos);

  // 손가락 x → 알약의 칸 위치 (0 ~ 탭 수-1)
  const posAt = (clientX: number) => {
    const el = navRef.current!;
    const pad = parseFloat(getComputedStyle(el).paddingLeft);
    const tabW = (el.clientWidth - pad * 2) / TABS.length;
    const left = el.getBoundingClientRect().left + el.clientLeft + pad;
    return slotPosition(clientX, left, tabW, TABS.length);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragRef.current = { startX: e.clientX, moved: false };
  };

  const onPointerMove = (e: PointerEvent) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (!drag.moved) {
      if (Math.abs(e.clientX - drag.startX) < DRAG_START_PX) return;
      drag.moved = true;
      navRef.current!.setPointerCapture(e.pointerId);
    }
    const pos = posAt(e.clientX);
    setDragPos(pos);
    TABS[Math.round(pos)].preload?.();
  };

  const endDrag = (e: PointerEvent, commit: boolean) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    setDragPos(null);
    const index = Math.round(posAt(e.clientX));
    if (commit && index !== activeIndex) navigate(TABS[index].to);
  };

  const pillStyle = { '--pos': dragPos ?? Math.max(activeIndex, 0), '--n': TABS.length } as CSSProperties;

  return (
    <nav
      ref={navRef}
      className={`bottom-tabs${dragPos !== null ? ' is-dragging' : ''}`}
      aria-label="메뉴"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={e => endDrag(e, true)}
      onPointerCancel={e => endDrag(e, false)}
    >
      <span className="bottom-tabs-pill" style={pillStyle} data-hidden={activeIndex < 0 && dragPos === null} aria-hidden />
      {TABS.map((tab, i) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={`bottom-tab${i === shownIndex ? ' active' : ''}`}
          aria-current={i === activeIndex ? 'page' : undefined}
          onPointerDown={tab.preload}
          onMouseEnter={tab.preload}
        >
          <tab.Icon size={20} />
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
