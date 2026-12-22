// One stage of the pipeline: its job name, what it waits for and what it does.
export default function StageCard({ job, title, needs = [], children }) {
  return (
    <article className="stage" aria-label={title}>
      <h3>{title} <code dir="ltr">{job}</code></h3>
      <p className="needs">
        {needs.length === 0 ? 'منتظر کاری نمی‌ماند' : <>بعد از <span dir="ltr">{needs.join(', ')}</span></>}
      </p>
      <p>{children}</p>
    </article>
  );
}
