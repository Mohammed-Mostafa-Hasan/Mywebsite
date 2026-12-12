export interface StepItem {
  marker: string;
  title: string;
  description: string;
}

/** Numbered rows used for the course syllabus and the solution process. */
export function StepList({ items }: { items: readonly StepItem[] }) {
  return (
    <ol className="step-list">
      {items.map((item) => (
        <li key={`${item.marker}-${item.title}`} className="step-list__item">
          <span className="step-list__marker">{item.marker}</span>
          <div>
            <h3 className="step-list__title">{item.title}</h3>
            <p className="small muted">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
