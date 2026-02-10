const { GEMINI_API_KEY } = require('../config');
const { GoogleGenerativeAI } = require('@google/generative-ai');

exports.getAIResponse = async (query) => {
  if (typeof query !== 'string') {
    const err = new Error('Invalid input for AI. Must be a string.');
    err.statusCode = 400;
    throw err;
  }

  if (!GEMINI_API_KEY) {
    const err = new Error('GEMINI_API_KEY is not set.');
    err.statusCode = 500;
    throw err;
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY.trim());
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
    const prompt = `Answer the following question in a single word only. Question: ${query}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    const err = new Error('Error: Failed to fetch AI response.');
    err.statusCode = 500;
    throw err;
  }
};
