import { useState } from 'react';

// A list the reader can tick off. Shows how many are done.
export default function Checklist({ title, items }) {
  const [done, setDone] = useState(() => new Set());

  function toggle(item) {
    const next = new Set(done);
    if (!next.delete(item)) {
      next.add(item);
    }
    setDone(next);
  }

  return (
    <section className="checklist" aria-label={title}>
      <h2>{title}</h2>
      <p role="status">
        {done.size === items.length
          ? 'همه انجام شد'
          : `${done.size.toLocaleString('fa-IR')} از ${items.length.toLocaleString('fa-IR')} انجام شد`}
      </p>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={done.has(item)} onChange={() => toggle(item)} />
              {item}
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
