import Dashboard from './pages/Dashboard.jsx';
import Nachrichten from './pages/Nachrichten.jsx';
import Login from './pages/Login.jsx';

// Alle Seiten der Anwendung. Die Reihenfolge bestimmt die Navigation.
export const seiten = [
  { pfad: '/', titel: 'Dashboard', element: <Dashboard /> },
  { pfad: '/nachrichten', titel: 'Nachrichten', element: <Nachrichten /> },
];

export const login = <Login />;
