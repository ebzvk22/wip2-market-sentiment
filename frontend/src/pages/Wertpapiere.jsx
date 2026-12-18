import { useState } from 'react';
import { Karte, Klasse, Seitenkopf, klasseVonScore } from '../components/Bausteine.jsx';
import { wertpapiere } from '../data/beispieldaten.js';

const MAX = 20;

export default function Wertpapiere() {
  const [suche, setSuche] = useState('');
  // Die Beobachtungsliste liegt vorerst nur im Browser. Später speichert sie die API je Benutzer.
  const [liste, setListe] = useState(wertpapiere.map((w) => w.ticker));

  const treffer = wertpapiere.filter((w) => `${w.ticker} ${w.name}`.toLowerCase().includes(suche.toLowerCase()));
  const umschalten = (ticker) =>
    setListe((alt) => (alt.includes(ticker) ? alt.filter((t) => t !== ticker) : [...alt, ticker]));

  return (
    <>
      <Seitenkopf titel="Wertpapiere" text={`Wertpapiere suchen und die eigene Beobachtungsliste pflegen (max. ${MAX})`} />

      <div className="grid cols">
        <Karte titel="Wertpapier suchen" tag="LF-02" className="span2">
          <input className="input" aria-label="Suche nach Ticker oder Name" placeholder="Ticker oder Name, z. B. SAP" value={suche} onChange={(e) => setSuche(e.target.value)} />
          <div className="table-wrap">
            <table>
              <thead><tr><th>Ticker</th><th>Name</th><th>Art</th><th>Markt</th><th /></tr></thead>
              <tbody>
                {treffer.map((w) => (
                  <tr key={w.ticker}>
                    <td><b>{w.ticker}</b></td><td>{w.name}</td><td>{w.art}</td><td className="lbl">{w.markt}</td>
                    <td className="num">
                      <button className={`btn ${liste.includes(w.ticker) ? '' : 'primary'}`} onClick={() => umschalten(w.ticker)}>
                        {liste.includes(w.ticker) ? 'Entfernen' : '+ Hinzufügen'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Karte>

        <Karte>
          <div className="card-head"><h2>Meine Beobachtungsliste</h2><span className="lbl">{liste.length} von {MAX}</span></div>
          {wertpapiere.filter((w) => liste.includes(w.ticker)).map((w) => (
            <div key={w.ticker} className="box row between" style={{ padding: '10px 12px' }}>
              <span><b>{w.ticker}</b> <span className="lbl">{w.art}</span></span>
              <span className="row">
                <Klasse klasse={klasseVonScore(w.score)}>{w.score}</Klasse>
                <Klasse klasse={w.datenstand === 'aktuell' ? 'positiv' : 'negativ'}>{w.datenstand}</Klasse>
              </span>
            </div>
          ))}
          <span className="lbl" style={{ fontSize: 12 }}>Datenstand (LF-10): „veraltet“, wenn der letzte Import länger als 16 Stunden zurückliegt.</span>
        </Karte>
      </div>
    </>
  );
}
