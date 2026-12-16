import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import MovedScreen from './components/MovedScreen';
import { domainMoveState } from './lib/domainMove';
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
const moved = domainMoveState(window.location, Date.now()) === 'moved';

function App() {
  if (moved) return <MovedScreen />;
  return <RouterProvider router={router} />;
}

export default App;
