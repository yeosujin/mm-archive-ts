import { NEW_HOST, newAddressUrl, oldAddressUrl } from '../lib/domainMove';

/** 주소 이전 안내 전체 화면. moved: 옛 주소에서 이전일 이후 · early: 새 주소에서 이전일 전 */
export default function MovedScreen({ kind }: { kind: 'moved' | 'early' }) {
  const early = kind === 'early';
  return (
    <main className="moved">
      <span className="moved-mark">mmemory</span>
      <h1 className="moved-title">{early ? '1월 1일부터 이용할 수 있어요' : '주소가 바뀌었어요'}</h1>
      <p className="moved-host">{NEW_HOST}</p>
      {early ? (
        <>
          <a className="moved-go" href={oldAddressUrl(window.location)}>지금 쓰던 주소로 가기</a>
          <p className="moved-note">지금은 기존 주소에서 그대로 이용하실 수 있어요.</p>
        </>
      ) : (
        <>
          <a className="moved-go" href={newAddressUrl(window.location)}>새 주소로 가기</a>
          <p className="moved-note">
            홈 화면에 추가해 쓰셨다면 새 주소를 브라우저에서 열고 다시 추가해 주세요.
            <br />
            지금 주소는 곧 접속이 끊겨요.
          </p>
        </>
      )}
    </main>
  );
}
