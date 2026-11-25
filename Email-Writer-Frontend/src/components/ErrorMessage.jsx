import { Typography } from '@mui/material';

function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <Typography color="error" sx={{ mb: 2 }}>
      {message}
    </Typography>
  );
}

export default ErrorMessage;
