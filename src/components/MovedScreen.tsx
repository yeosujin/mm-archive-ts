import { NEW_HOST, newAddressUrl } from '../lib/domainMove';

/** 옛 주소에서 이전일 이후에 사이트 대신 보여주는 화면 */
export default function MovedScreen() {
  return (
    <main className="moved">
      <span className="moved-mark">mmemory</span>
      <h1 className="moved-title">주소가 바뀌었어요</h1>
      <p className="moved-host">{NEW_HOST}</p>
      <a className="moved-go" href={newAddressUrl(window.location)}>새 주소로 가기</a>
      <p className="moved-note">
        홈 화면에 추가해 쓰셨다면 새 주소를 브라우저에서 열고 다시 추가해 주세요.
        <br />
        지금 주소는 곧 접속이 끊겨요.
      </p>
    </main>
  );
}
