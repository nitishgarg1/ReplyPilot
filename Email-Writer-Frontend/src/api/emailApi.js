import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/api/email/generate`;

export const generateEmailReply = async ({ emailContent, tone }) => {
  const response = await axios.post(API_URL, { emailContent, tone });
  return typeof response.data === 'string'
    ? response.data
    : JSON.stringify(response.data);
};