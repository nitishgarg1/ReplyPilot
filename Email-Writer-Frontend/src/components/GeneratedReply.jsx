import { Box, Button, TextField, Typography } from '@mui/material';

function GeneratedReply({ reply }) {
  if (!reply) return null;

  const handleCopy = () => navigator.clipboard.writeText(reply);

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Generated Reply:
      </Typography>

      <TextField
        fullWidth
        multiline
        rows={6}
        variant="outlined"
        value={reply}
        inputProps={{ readOnly: true }}
      />

      <Button variant="outlined" sx={{ mt: 2 }} onClick={handleCopy}>
        Copy to Clipboard
      </Button>
    </Box>
  );
}

export default GeneratedReply;
