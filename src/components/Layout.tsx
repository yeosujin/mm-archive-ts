import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { SearchIcon, ArrowUpIcon, AskIcon, HomeIcon, MomentIcon, PostIcon, ChatIcon, CalendarIcon } from './Icons';
import { useData } from '../hooks/useData';
import EntrySplash from './EntrySplash';

/** 검색 화면은 헤더 첫 줄(로고·아이콘)을 비워 두고, 검색 화면이 자기 머리줄(‹ + 검색창)을 여기에 띄운다 */
export interface LayoutContext {
  headerSlot: HTMLDivElement | null;
}

// 하단 탭. 사진·글은 한 탭이고 그 안에서 상단 탭(SUB_TABS)으로 나뉜다
const TABS = [
  { to: '/', label: '홈', Icon: HomeIcon, match: ['/'], preload: undefined },
  { to: '/videos', label: '모먼트', Icon: MomentIcon, match: ['/videos', '/moments'], preload: () => import('../pages/Videos') },
  { to: '/photos', label: '사진·글', Icon: PostIcon, match: ['/photos', '/posts'], preload: () => import('../pages/Photos') },
  { to: '/episodes', label: '에피소드', Icon: ChatIcon, match: ['/episodes'], preload: () => import('../pages/Episodes') },
  { to: '/calendar', label: '캘린더', Icon: CalendarIcon, match: ['/calendar'], preload: () => import('../pages/Calendar') },
];

const SUB_TABS = [
  { to: '/photos', label: '사진', preload: () => import('../pages/Photos') },
  { to: '/posts', label: '포스트', preload: () => import('../pages/Posts') },
];

const isUnder = (pathname: string, base: string) =>
  pathname === base || (base !== '/' && pathname.startsWith(`${base}/`));

// 다크 모드는 기기 설정을 따른다
const DARK_QUERY = '(prefers-color-scheme: dark)';
const subscribeDark = (onChange: () => void) => {
  const mq = window.matchMedia(DARK_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};
const getDark = () => window.matchMedia(DARK_QUERY).matches;

const preloadSearch = () => import('../pages/Search');

export default function Layout() {
  const { fetchMemberSettings } = useData();

  useEffect(() => {
    fetchMemberSettings();
  }, [fetchMemberSettings]);
  const isDarkMode = useSyncExternalStore(subscribeDark, getDark);

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
  }, [isDarkMode]);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [headerHidden, setHeaderHidden] = useState(false);
  const [headerSlot, setHeaderSlot] = useState<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  // 스크롤 한 곳에서: 맨 위로 버튼 + 아래로 내리면 헤더 숨김, 조금이라도 올리면 다시 보임
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setShowBackToTop(y > 300);
      if (y <= 0) {
        setHeaderHidden(false);
        lastY = y;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < 6) return; // 잔떨림 무시 — 작은 움직임은 쌓아서 본다
      setHeaderHidden(delta > 0 && y > (headerRef.current?.offsetHeight ?? 0));
      lastY = y;
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const navigate = useNavigate();
  const location = useLocation();
  const isAskPage = location.pathname === '/ask' || location.pathname.startsWith('/ask/');
  const isSearchPage = location.pathname === '/search';
  // 검색 화면은 로고 줄 대신 자기 머리줄. 검색·문의 화면은 어느 탭에도 속하지 않아 하단 탭이 없다
  const ownHeader = isSearchPage;
  const showTabs = !isSearchPage && !isAskPage;

  // 돋보기: 검색 화면으로. iOS는 화면이 바뀐 뒤의 focus()로는 키보드를 띄우지 않아서,
  // 누르는 순간 숨은 입력칸에 먼저 focus해 키보드를 띄우고 검색 화면 입력창(autoFocus)이 이어받는다
  const kbProxyRef = useRef<HTMLInputElement>(null);
  const openSearch = () => {
    kbProxyRef.current?.focus({ preventScroll: true });
    navigate('/search');
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}${showTabs ? ' app--tabbed' : ''}`}>
      <header ref={headerRef} className={`header${headerHidden ? ' header--hidden' : ''}`}>
        {ownHeader ? (
          <div className="header-content page-head" ref={setHeaderSlot} />
        ) : (
          <div className="header-content header-content--center">
            <span className="header-start">
              {/* 문의(/ask): 어느 화면에서든 한 번에. 문의 화면에선 그 자리가 홈으로 (탭 줄이 없어서) */}
              {isAskPage ? (
                <NavLink to="/" className="header-icon-btn header-icon-btn--start" aria-label="홈">
                  <HomeIcon size={17} />
                </NavLink>
              ) : (
                <NavLink
                  to="/ask"
                  className="header-icon-btn header-icon-btn--start"
                  aria-label="궁금한 점·요청 남기기"
                  onMouseEnter={() => import('../pages/Ask')}
                >
                  <AskIcon size={17} />
                </NavLink>
              )}
            </span>
            <NavLink to="/" className="logo">
              mmemory
            </NavLink>
            <span className="header-end">
              <button
                type="button"
                className="header-icon-btn"
                onClick={openSearch}
                onPointerDown={preloadSearch}
                onMouseEnter={preloadSearch}
                aria-label="검색"
              >
                <SearchIcon size={17} />
              </button>
            </span>
          </div>
        )}

        {SUB_TABS.some(tab => isUnder(location.pathname, tab.to)) && (
          <nav className="top-tabs" aria-label="사진·글">
            {SUB_TABS.map(tab => (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) => `top-tab ${isActive ? 'active' : ''}`}
                onPointerDown={tab.preload}
                onMouseEnter={tab.preload}
              >
                {tab.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="main">
        <Outlet context={{ headerSlot } satisfies LayoutContext} />
      </main>

      <footer className="footer">
        <p>© 2026 mmemory. Made with ㅡㅡ</p>
      </footer>

      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="맨 위로"
      >
        <ArrowUpIcon size={18} />
      </button>

      {showTabs && (
        <nav className="bottom-tabs" aria-label="메뉴">
          {TABS.map(tab => {
            const active = tab.match.some(base => isUnder(location.pathname, base));
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={`bottom-tab${active ? ' active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onPointerDown={tab.preload}
                onMouseEnter={tab.preload}
              >
                <tab.Icon size={20} />
                <span>{tab.label}</span>
              </NavLink>
            );
          })}
        </nav>
      )}

      <input ref={kbProxyRef} className="kb-proxy" type="text" tabIndex={-1} aria-hidden />

      <EntrySplash />
    </div>
  );
}
