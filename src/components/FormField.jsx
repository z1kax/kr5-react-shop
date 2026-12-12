function FormField({ id, label, type = 'text', value, error, onChange, onBlur }) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="form-field__input"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        aria-invalid={error ? 'true' : 'false'}
      />
      {error ? <p className="form-field__error">{error}</p> : null}
    </div>
  );
}

export default FormField;