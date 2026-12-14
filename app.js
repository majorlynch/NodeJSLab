const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { geminiChat, mistralChat, deepseekChat, chatGPTChat } = require('./services/apiService');
const { chatGPTGenImage } = require('./services/apiImageService');
const { submitContact } = require('./services/emailService');

const port = process.env.PORT || 3000;

const app = express();

app.use(cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.get('/api/check', function (req, res) {
  res.json({ message: "hello there" }) 
});

app.get('/api/geminikey', (req, res) => {
  res.json({
    API_KEY_GEMINI: process.env.API_KEY_GEMINI})
})

app.post('/api/geminichat', async (req, res) => {
  const { chatPrompt, userHistory, aiHistory } = req.body;
  try {
    const geminiResponse = await geminiChat(chatPrompt, userHistory, aiHistory);
    res.json(geminiResponse);
  } catch (err) {
    res.status(500).json({ error: err });
  }
})

app.post("/api/email", submitContact);


app.post('/api/deepseekchat', async (req, res) => {
  const { messages } = req.body;
  try {
    const deepSeekResponse = await deepseekChat(messages);
    res.json(deepSeekResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/mistralchat', async (req, res) => {
  const { messages } = req.body;
  try {
    const gptResponse = await mistralChat(messages);
    res.json(gptResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})

app.post('/api/chatgptchat', async (req, res) => {
  const { messages } = req.body;
  try {
    const gptResponse = await chatGPTChat(messages);
    res.json(gptResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/chatgptgenimage', async (req, res) => {
  const { prompt, model } = req.body;
  try {
    const gptResponse = await chatGPTGenImage(prompt, model);
    res.json(gptResponse);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



//the server is listening on port 3000 for connections
app.listen(port, function () {
  console.log('Example app listening on port 3000!')
});
