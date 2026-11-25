import { TextField } from '@mui/material';

function EmailInput({ value, onChange }) {
  return (
    <TextField
      fullWidth
      multiline
      rows={6}
      variant="outlined"
      label="Original Email Content"
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      sx={{ mb: 2 }}
    />
  );
}

export default EmailInput;
