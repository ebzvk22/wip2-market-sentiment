import { Link, NavLink, Outlet } from 'react-router-dom';
import { seiten } from '../routes.jsx';

function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect width="28" height="28" rx="7" fill="#1F5FA8" />
      <path d="M6 19l5-6 4 3 7-8" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Rahmen für alle Seiten nach dem Login: Kopfzeile mit Navigation, darunter der Seiteninhalt.
export default function Layout() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand"><Logo /> Market Sentiment</Link>
        <nav className="topnav" aria-label="Hauptnavigation">
          {seiten.map((s) => (
            <NavLink key={s.pfad} to={s.pfad} end={s.pfad === '/'}>{s.titel}</NavLink>
          ))}
        </nav>
        <div className="topbar-right">
          <span className="avatar" title="Angemeldeter Benutzer">MS</span>
          <Link to="/login" className="btn">Abmelden</Link>
        </div>
      </header>
      <main className="page">
        <Outlet />
        <p className="footnote">Keine Anlageempfehlung. Analyse der Nachrichtenstimmung zu Informationszwecken.</p>
      </main>
    </>
  );
}
