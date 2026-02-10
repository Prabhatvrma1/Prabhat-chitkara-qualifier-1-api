require('dotenv').config();

const OFFICIAL_EMAIL = process.env.OFFICIAL_EMAIL || 'user@chitkara.edu.in';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 3000;

module.exports = {
  OFFICIAL_EMAIL,
  GEMINI_API_KEY,
  PORT
};
