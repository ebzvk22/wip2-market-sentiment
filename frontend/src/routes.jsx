import Dashboard from './pages/Dashboard.jsx';
import Nachrichten from './pages/Nachrichten.jsx';
import Marktdaten from './pages/Marktdaten.jsx';
import Analyse from './pages/Analyse.jsx';
import Login from './pages/Login.jsx';

// Alle Seiten der Anwendung. Die Reihenfolge bestimmt die Navigation.
export const seiten = [
  { pfad: '/', titel: 'Dashboard', element: <Dashboard /> },
  { pfad: '/nachrichten', titel: 'Nachrichten', element: <Nachrichten /> },
  { pfad: '/marktdaten', titel: 'Marktdaten', element: <Marktdaten /> },
  { pfad: '/analyse', titel: 'Sentiment-Analyse', element: <Analyse /> },
];

export const login = <Login />;
