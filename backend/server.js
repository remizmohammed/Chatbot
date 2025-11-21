const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const OpenAI = require('openai');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// OpenAI API Configuration (v4+)
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Endpoint
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  try {
    const response = await openai.responses.create({
      model: "gpt-5-nano",
      input: message,
      store: true,
    });

    res.json({
      message: response.output_text.trim(),
    });
  } catch (error) {
    console.error('Error with OpenAI API:', error.message);
    res.status(500).json({ error: 'Something went wrong!' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Development mode - watching for changes - TEST EDIT');
});