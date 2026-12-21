import { NEW_HOST, OLD_HOST, newAddressUrl, oldAddressUrl, timeLeft } from '../lib/domainMove';

/** 새 주소에서 이전일 전에 보이는 화면 */
function ComingSoon() {
  const t = timeLeft(Date.now());
  // 달력 기준 D-day (오늘이 12/31이면 D-1)
  const days = t.days + (t.hours + t.minutes + t.seconds > 0 ? 1 : 0);
  return (
    <main className="soon">
      <p className="soon-days">D-{days}</p>
      <p className="soon-line">1월 1일에 열려요</p>
      <a className="soon-link" href={oldAddressUrl(window.location)}>그때까지는 {OLD_HOST}에서 →</a>
    </main>
  );
}

/** 옛 주소에서 이전일 이후에 보이는 화면 */
function Moved() {
  return (
    <main className="mv">
      <p className="mv-title">주소가 바뀌었어요</p>
      <a className="mv-link" href={newAddressUrl(window.location)}>{NEW_HOST} →</a>
      <p className="mv-note">홈 화면에 추가해 쓰셨다면 새 주소에서 다시 추가해 주세요</p>
    </main>
  );
}

/** 주소 이전 안내 전체 화면. moved: 옛 주소에서 이전일 이후 · early: 새 주소에서 이전일 전 */
export default function MovedScreen({ kind }: { kind: 'moved' | 'early' }) {
  return kind === 'early' ? <ComingSoon /> : <Moved />;
}
