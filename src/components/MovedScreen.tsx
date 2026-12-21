import { useEffect, useState } from 'react';
import { NEW_HOST, OLD_HOST, isMoveDay, newAddressUrl, oldAddressUrl, timeLeft } from '../lib/domainMove';

/** 새 주소에서 이전일 전에 보이는 화면 */
function ComingSoon() {
  const [t] = useState(() => timeLeft(Date.now())); // 접속할 때 한 번만 계산한다
  // 달력 기준 D-day (오늘이 12/31이면 D-1)
  const days = t.days + (t.hours + t.minutes + t.seconds > 0 ? 1 : 0);
  const [opened, setOpened] = useState(() => isMoveDay(Date.now()));
  useEffect(() => {
    if (opened) return;
    const id = setInterval(() => {
      if (isMoveDay(Date.now())) setOpened(true);
    }, 1000);
    return () => clearInterval(id);
  }, [opened]);
  return (
    <main className="soon">
      <span className="wordmark">mmemory</span>
      <p className="soon-days">D-{days}</p>
      <p className="soon-line">{opened ? '이제 열렸어요' : '한국시간 1월 1일 0시에 열려요'}</p>
      <button type="button" className="soon-btn" disabled={!opened} onClick={() => window.location.reload()}>
        {opened ? '새로고침해서 들어가기' : '새로고침'}
      </button>
      {!opened && (
        <p className="soon-note">
          그때까지는 <a href={oldAddressUrl(window.location)}>{OLD_HOST}</a>에서 이용하실 수 있어요
        </p>
      )}
    </main>
  );
}

/** 옛 주소에서 이전일 이후에 보이는 화면 */
function Moved() {
  return (
    <main className="ad-moved">
      <span className="wordmark">mmemory</span>
      <p className="ad-title">주소가 바뀌었어요</p>
      <p className="ad-host">{NEW_HOST}</p>
      <a className="ad-btn" href={newAddressUrl(window.location)}>새 주소로 가기</a>
      <p className="ad-note">홈 화면에 추가해 쓰셨다면 새 주소에서 다시 추가해 주세요</p>
    </main>
  );
}

/** 주소 이전 안내 전체 화면. moved: 옛 주소에서 이전일 이후 · early: 새 주소에서 이전일 전 */
export default function MovedScreen({ kind }: { kind: 'moved' | 'early' }) {
  return kind === 'early' ? <ComingSoon /> : <Moved />;
}
