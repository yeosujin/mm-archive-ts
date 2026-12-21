import { NEW_HOST, newAddressUrl, oldAddressUrl } from '../lib/domainMove';

// 임시 앱 아이콘(픽셀 하트). 새 로고가 정해지면 이 한 곳만 바꾼다
const HEART = ['.###...###.', '#####.#####', '###########', '###########', '###########', '.#########.', '..#######..', '...#####...', '....###....', '.....#.....'];

function AppIcon() {
  return (
    <svg className="moved-icon" viewBox="0 0 18 18" aria-hidden>
      <defs>
        <linearGradient id="moved-bg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <rect width="18" height="18" rx="4.4" fill="url(#moved-bg)" />
      {HEART.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? <rect key={`${x}-${y}`} x={x + 3.5} y={y + 4} width="1.06" height="1.06" fill="#fff" shapeRendering="crispEdges" /> : null)))}
    </svg>
  );
}

/** 주소 이전 안내 전체 화면. moved: 옛 주소에서 이전일 이후 · early: 새 주소에서 이전일 전 */
export default function MovedScreen({ kind }: { kind: 'moved' | 'early' }) {
  const early = kind === 'early';
  return (
    <main className="moved">
      <AppIcon />
      <h1 className="moved-title">{early ? '1월 1일부터\n이용할 수 있어요' : '주소가\n바뀌었어요'}</h1>
      <p className="moved-host">{NEW_HOST}</p>
      {early ? (
        <>
          <a className="moved-go" href={oldAddressUrl(window.location)}>지금 쓰던 주소로 가기</a>
          <p className="moved-note">그때까지는 기존 주소에서 그대로 이용하실 수 있어요</p>
        </>
      ) : (
        <>
          <a className="moved-go" href={newAddressUrl(window.location)}>새 주소로 가기</a>
          <p className="moved-note">
            홈 화면에 추가해 쓰셨다면
            <br />
            새 주소를 브라우저에서 열고 다시 추가해 주세요
          </p>
        </>
      )}
    </main>
  );
}
