import { useState } from 'react';
import ButtonDemo from './playground/sections/ButtonDemo';
import CardDemo from './playground/sections/CardDemo';
import LabelDemo from './playground/sections/LabelDemo';
import KbdDemo from './playground/sections/KbdDemo';
import BadgeDemo from './playground/sections/BadgeDemo';
import ChipDemo from './playground/sections/ChipDemo';
import IconTileDemo from './playground/sections/IconTileDemo';
import InputDemo from './playground/sections/InputDemo';
import SelectDemo from './playground/sections/SelectDemo';
import SwitchDemo from './playground/sections/SwitchDemo';
import SearchTriggerDemo from './playground/sections/SearchTriggerDemo';
import SegmentedDemo from './playground/sections/SegmentedDemo';
import AccordionDemo from './playground/sections/AccordionDemo';
import ConfigFormDemo from './playground/sections/ConfigFormDemo';
import ShellDemo from './playground/sections/ShellDemo';
import HeroDemo from './playground/sections/HeroDemo';
import './playground/playground.css';

function Section({ id, title, children }) {
  return (
    <section className="playground__section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="playground__section-title">{title}</h2>
      {children}
    </section>
  );
}

function App() {
  // index.html sets .dark before first paint from prefers-color-scheme; start from that.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    setDark(next);
  };

  return (
    <div className="tu-root playground">
      <a className="tu-skip-link" href="#content">Skip to content</a>

      <header className="playground__header">
        <span className="playground__brand">trace-ui</span>
        <button
          type="button"
          className="playground__theme tu-press"
          aria-pressed={dark}
          onClick={toggleTheme}
        >
          Dark theme
        </button>
      </header>

      <main id="content" className="playground__main" tabIndex={-1}>
        <Section id="button" title="Button"><ButtonDemo /></Section>
        <Section id="card" title="Card"><CardDemo /></Section>
        <Section id="label" title="Label"><LabelDemo /></Section>
        <Section id="kbd" title="Kbd"><KbdDemo /></Section>
        <Section id="badge" title="Badge"><BadgeDemo /></Section>
        <Section id="chip" title="Chip"><ChipDemo /></Section>
        <Section id="icon-tile" title="Icon tile"><IconTileDemo /></Section>
        <Section id="input" title="Input and textarea"><InputDemo /></Section>
        <Section id="select" title="Select"><SelectDemo /></Section>
        <Section id="switch" title="Switch"><SwitchDemo /></Section>
        <Section id="search-trigger" title="Search trigger"><SearchTriggerDemo /></Section>
        <Section id="segmented" title="Segmented"><SegmentedDemo /></Section>
        <Section id="accordion" title="Accordion"><AccordionDemo /></Section>
        <Section id="config-form" title="Config form"><ConfigFormDemo /></Section>
        <Section id="shell" title="Sidebar and top bar"><ShellDemo /></Section>
        <Section id="hero" title="Hero and section header"><HeroDemo /></Section>
      </main>
    </div>
  );
}

export default App;
