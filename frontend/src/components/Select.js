import '../styles/forms.css';

function Select({ id, label, value, onChange, options = [], error, placeholder }) {
  const hasError = Boolean(error);
  const errorId = `${id}-error`;

  return (
    <div className={`tf-field${hasError ? ' tf-field--error' : ''}`}>
      <label className="tf-field__label" htmlFor={id}>{label}</label>
      <select
        id={id}
        name={id}
        className="tf-field__control tf-field__control--select"
        value={value}
        onChange={onChange}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={hasError ? errorId : undefined}
      >
        {placeholder ? <option value="" disabled>{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {hasError ? <span className="tf-field__msg" id={errorId}>{error}</span> : null}
    </div>
  );
}

export default Select;
