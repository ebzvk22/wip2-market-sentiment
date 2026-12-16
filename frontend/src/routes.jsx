import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login.jsx';

// Alle Seiten der Anwendung. Die Reihenfolge bestimmt die Navigation.
export const seiten = [
  { pfad: '/', titel: 'Dashboard', element: <Dashboard /> },
];

export const login = <Login />;
