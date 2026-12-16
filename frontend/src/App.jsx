import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { seiten, login } from './routes.jsx';

export default function App() {
  return (
    <Routes>
      {login && <Route path="/login" element={login} />}
      <Route element={<Layout />}>
        {seiten.map((s) => (
          <Route key={s.pfad} path={s.pfad} element={s.element} />
        ))}
      </Route>
    </Routes>
  );
}
