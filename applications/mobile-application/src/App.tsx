import { useEffect, useState } from 'react';
import { PrototypeProvider } from './controls';
import { screens } from './screens';

function validPage(value: string) {
  return screens.some(screen => screen.id === value) ? value : 'cover';
}

export default function App() {
  const [page, setPage] = useState(() => validPage(window.location.hash.slice(1)));
  const [scale, setScale] = useState(() => Math.min(1, window.innerWidth / 390));

  useEffect(() => {
    const resize = () => setScale(Math.min(1, window.innerWidth / 390));
    const back = () => { setPage(validPage(window.location.hash.slice(1))); window.scrollTo(0, 0); };
    window.addEventListener('resize', resize);
    window.addEventListener('popstate', back);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('popstate', back);
    };
  }, []);

  useEffect(() => { document.title = `HackAI 2027 — ${page.replaceAll('-', ' ')}`; }, [page]);

  function navigate(target: string) {
    const nextPage = validPage(target);
    window.history.pushState(null, '', `#${nextPage}`);
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  return (
    <PrototypeProvider navigate={navigate}>
      <main className="phone" style={{ zoom: scale }} aria-label="HackAI mobile application">
        {screens.map(({ id, figmaNode, height, Component }) => (
          <section key={id} id={id} className="screen" hidden={page !== id} data-figma-node={figmaNode}
            style={{ height }} aria-label={id.replaceAll('-', ' ')}>
            <Component />
          </section>
        ))}
      </main>
    </PrototypeProvider>
  );
}
