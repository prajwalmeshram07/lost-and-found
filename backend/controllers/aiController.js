import axios from 'axios';

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export const analyzeItem = async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/ai/analyze-image`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: 'AI Analysis Failed', error: error.message });
  }
};

export const explainMatch = async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/ai/explain-match`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: 'AI Explanation Failed', error: error.message });
  }
};

export const getFingerprint = async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/ai/fingerprint`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: 'AI Fingerprinting Failed', error: error.message });
  }
};

export const translateText = async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/ai/translate`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: 'AI Translation Failed', error: error.message });
  }
};
