import Dashboard from './pages/Dashboard.jsx';
import Nachrichten from './pages/Nachrichten.jsx';
import Marktdaten from './pages/Marktdaten.jsx';
import Analyse from './pages/Analyse.jsx';
import Wertpapiere from './pages/Wertpapiere.jsx';
import Auswertungen from './pages/Auswertungen.jsx';
import Einstellungen from './pages/Einstellungen.jsx';
import Login from './pages/Login.jsx';

// Alle Seiten der Anwendung. Die Reihenfolge bestimmt die Navigation.
export const seiten = [
  { pfad: '/', titel: 'Dashboard', element: <Dashboard /> },
  { pfad: '/nachrichten', titel: 'Nachrichten', element: <Nachrichten /> },
  { pfad: '/marktdaten', titel: 'Marktdaten', element: <Marktdaten /> },
  { pfad: '/analyse', titel: 'Sentiment-Analyse', element: <Analyse /> },
  { pfad: '/wertpapiere', titel: 'Wertpapiere', element: <Wertpapiere /> },
  { pfad: '/auswertungen', titel: 'Auswertungen', element: <Auswertungen /> },
  { pfad: '/einstellungen', titel: 'Einstellungen', element: <Einstellungen /> },
];

export const login = <Login />;
