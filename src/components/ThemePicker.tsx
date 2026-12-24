import { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';

const palettes = [
  { id: 'teal', name: 'Teal & Mint', primary: '#0D2626', accent: '#5CE1B8' },
  { id: 'blue', name: 'Charcoal & Blue', primary: '#111827', accent: '#3B82F6' },
  { id: 'indigo', name: 'Indigo & Violet', primary: '#1E1B4B', accent: '#8B5CF6' },
  { id: 'terra', name: 'Espresso & Terra', primary: '#2C1F1A', accent: '#D97757' },
];

export function ThemePicker() {
  const [active, setActive] = useState('teal');

  useEffect(() => {
    if (active === 'teal') {
      document.documentElement.removeAttribute('data-palette');
    } else {
      document.documentElement.setAttribute('data-palette', active);
    }
  }, [active]);

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md no-print">
      <Palette className="h-4 w-4 text-slate-500" />
      {palettes.map((p) => {
        const isActive = active === p.id;
        return (
          <button
            key={p.id}
            type="button"
            onClick={() => setActive(p.id)}
            title={`Preview ${p.name}`}
            aria-label={`Preview ${p.name}`}
            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-transform ${
              isActive ? 'scale-110 border-slate-900' : 'border-transparent hover:scale-105'
            }`}
            style={{ backgroundColor: p.primary }}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: p.accent }}
            />
          </button>
        );
      })}
    </div>
  );
}
