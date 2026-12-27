import { useState } from 'react';

export default function SupplyChecklist({ items }) {
  const [checked, setChecked] = useState({});

  const toggle = (item) => {
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const count = items.filter((item) => checked[item]).length;

  return (
    <div className="checklist-panel">
      <div className="checklist-bar">
        <span>
          Tap items as you gather them ({count} of {items.length} ready)
        </span>
        {count > 0 && (
          <button type="button" className="checklist-clear" onClick={() => setChecked({})}>
            Clear checks
          </button>
        )}
      </div>
      <ul className="checklist">
        {items.map((item) => {
          const isChecked = Boolean(checked[item]);
          return (
            <li key={item}>
              <label className={`checklist-item${isChecked ? ' checked' : ''}`}>
                <input type="checkbox" checked={isChecked} onChange={() => toggle(item)} />
                <span>{item}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
