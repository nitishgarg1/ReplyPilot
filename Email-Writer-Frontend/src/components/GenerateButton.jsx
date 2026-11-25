import { Button, CircularProgress } from '@mui/material';

function GenerateButton({ onClick, disabled, loading }) {
  return (
    <Button
      variant="contained"
      onClick={onClick}
      disabled={disabled || loading}
      fullWidth
    >
      {loading ? <CircularProgress size={24} /> : 'Generate Reply'}
    </Button>
  );
}

export default GenerateButton;
