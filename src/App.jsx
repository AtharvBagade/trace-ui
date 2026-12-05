import { useState } from 'react';
import './demo/demo.css';

// Every file in demo/sections is a section: default export = component, plus `order` and `title`.
const modules = import.meta.glob('./demo/sections/*.jsx', { eager: true });

const sections = Object.entries(modules)
  .map(([path, mod]) => ({
    id: path.split('/').pop().replace(/\.jsx$/, ''),
    title: mod.title,
    order: mod.order ?? Infinity,
    Component: mod.default,
  }))
  .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

function App() {
  // index.html sets .dark before first paint from prefers-color-scheme; start from that.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    setDark(next);
  };

  return (
    <div className="tu-root demo">
      <a className="tu-skip-link" href="#content">Skip to content</a>

      <header className="demo__header">
        <span className="demo__brand">trace-ui</span>
        <button
          type="button"
          className="demo__theme tu-press"
          aria-pressed={dark}
          onClick={toggleTheme}
        >
          Dark theme
        </button>
      </header>

      <main id="content" className="demo__main" tabIndex={-1}>
        {sections.map(({ id, title, Component }) => (
          <section key={id} className="demo__section" aria-labelledby={`${id}-title`}>
            <h2 id={`${id}-title`} className="demo__section-title">{title}</h2>
            <Component />
          </section>
        ))}
      </main>
    </div>
  );
}

export default App;
