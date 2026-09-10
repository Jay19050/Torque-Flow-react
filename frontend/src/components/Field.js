import '../styles/forms.css';

/* Label + control + error message. `error` is the same empty-string-means-valid
   shape the page validators produce. */
function Field({ id, label, type = 'text', as, value, onChange, error, hint, ...rest }) {
  const hasError = Boolean(error);
  const errorId = `${id}-error`;
  const Control = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div className={`tf-field${hasError ? ' tf-field--error' : ''}`}>
      <label className="tf-field__label" htmlFor={id}>{label}</label>
      <Control
        id={id}
        name={id}
        className="tf-field__control"
        value={value}
        onChange={onChange}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={hasError ? errorId : undefined}
        {...(as === 'textarea' ? {} : { type })}
        {...rest}
      />
      {hasError
        ? <span className="tf-field__msg" id={errorId}>{error}</span>
        : hint ? <span className="tf-field__hint">{hint}</span> : null}
    </div>
  );
}

export default Field;
