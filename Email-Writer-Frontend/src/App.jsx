import { useState } from 'react';
import './App.css';
import { Box, Container, Typography } from '@mui/material';

import EmailInput from './components/EmailInput';
import ToneSelect from './components/ToneSelect';
import GenerateButton from './components/GenerateButton';
import ErrorMessage from './components/ErrorMessage';
import GeneratedReply from './components/GeneratedReply';
import { generateEmailReply } from './api/emailApi';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const reply = await generateEmailReply({ emailContent, tone });
      setGeneratedReply(reply);
    } catch (err) {
      setError('Failed to generate email reply. Please try again');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>

      <Box sx={{ mx: 3 }}>
        <EmailInput value={emailContent} onChange={setEmailContent} />
        <ToneSelect value={tone} onChange={setTone} />
        <GenerateButton
          onClick={handleSubmit}
          disabled={!emailContent}
          loading={loading}
        />
      </Box>

      <ErrorMessage message={error} />
      <GeneratedReply reply={generatedReply} />
    </Container>
  );
}

export default App;
