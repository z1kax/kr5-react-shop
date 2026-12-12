import TextField from '@mui/material/TextField';

function FormField({ id, label, type = 'text', value, error, onChange, onBlur }) {
  return (
    <TextField
      fullWidth
      id={id}
      label={label}
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={onBlur}
      error={Boolean(error)}
      helperText={error || ' '}
    />
  );
}

export default FormField;