import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import MovedScreen from './components/MovedScreen';
import { domainMoveState, earlyAccessGranted } from './lib/domainMove';
import './App.css';
import './styles/admin.css';
import './styles/chips.css';
import './styles/moments.css';
import './styles/story.css';
import './styles/home.css';
import './styles/splash.css';
import './styles/calendar.css';
import './styles/search.css';
import './styles/ask.css';
import './styles/domain-move.css';

// 접속할 때 한 번만 정한다
const storage = (() => { try { return window.localStorage; } catch { return null; } })();
const gate = domainMoveState(window.location, Date.now(), earlyAccessGranted(window.location.search, storage));

function App() {
  if (gate === 'moved' || gate === 'early') return <MovedScreen kind={gate} />;
  return <RouterProvider router={router} />;
}

export default App;
