import * as icons from '../../icons';

export const order = 0;
export const title = 'Foundations';

const groups = [
  ['Surfaces', ['paper', 'paper-2', 'surface', 'surface-2', 'field']],
  ['Ink', ['ink', 'ink-2', 'ink-3', 'ink-4']],
  ['Browns', ['espresso', 'caramel', 'latte', 'accent']],
  ['Status', ['success', 'warning', 'danger']],
  ['Pastels', ['apricot', 'coral', 'rose', 'lavender', 'blue', 'cyan', 'mint', 'acid']],
];

const swatch = {
  width: 40,
  height: 40,
  borderRadius: 'var(--r-sm)',
  border: 'var(--bw) solid var(--edge)',
};

export default function FoundationsDemo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      {groups.map(([name, tokens]) => (
        <div key={name}>
          <p style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 8 }}>{name}</p>
          <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 12, padding: 0, listStyle: 'none' }}>
            {tokens.map((t) => (
              <li key={t} style={{ display: 'grid', gap: 4, justifyItems: 'center', fontSize: 12 }}>
                <span style={{ ...swatch, background: `var(--${t})` }} />
                <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-3)' }}>{t}</code>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div>
        <p style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-3)', marginBottom: 8 }}>Icons</p>
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 16, padding: 0, listStyle: 'none', color: 'var(--ink-2)' }}>
          {Object.entries(icons).map(([name, Icon]) => (
            <li key={name} title={name}>
              <Icon size={20} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
