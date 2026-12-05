import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { PrototypeProvider } from './controls';
import { screens } from './screens';

function validPage(value: string) { return screens.some(screen => screen.id === value) ? value : 'cover'; }
function desktopScale() { return .9747 * Math.min(.335, Math.max(1, window.innerWidth - 48) / 2880, Math.max(1, window.innerHeight - 48) / 2920); }

export default function App() {
  const [page, setPage] = useState(() => validPage(window.location.hash.slice(1)));
  const [scale, setScale] = useState(desktopScale);
  useEffect(() => {
    const resize = () => setScale(desktopScale());
    const back = () => { setPage(validPage(window.location.hash.slice(1))); window.scrollTo(0, 0); };
    window.addEventListener('resize', resize);
    window.addEventListener('popstate', back);
    return () => { window.removeEventListener('resize', resize); window.removeEventListener('popstate', back); };
  }, []);
  useEffect(() => { document.title = `HackAI 2027 — ${page}`; }, [page]);
  function navigate(target: string) {
    const next = validPage(target);
    window.history.pushState(null, '', `#${next}`);
    setPage(next);
    window.scrollTo(0, 0);
  }
  return <PrototypeProvider navigate={navigate}>
    <main className="desktop" style={{ '--comic-scale': scale } as CSSProperties} aria-label="HackAI desktop application">
      <div className="comic">{screens.map(({ id, Component }) => <section key={id} id={id} className="screen" aria-label={id} hidden={id !== page}><Component /></section>)}</div>
    </main>
  </PrototypeProvider>;
}
