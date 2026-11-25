import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

const TONES = [
  { value: '', label: 'None' },
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'friendly', label: 'Friendly' },
];

function ToneSelect({ value, onChange }) {
  return (
    <FormControl fullWidth sx={{ mb: 2 }}>
      <InputLabel>Tone (Optional)</InputLabel>
      <Select
        value={value || ''}
        label="Tone (Optional)"
        onChange={(e) => onChange(e.target.value)}
      >
        {TONES.map((tone) => (
          <MenuItem key={tone.value} value={tone.value}>
            {tone.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default ToneSelect;
