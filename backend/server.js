
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.get('/quiz', async (req, res) => {
  const level = req.query.level || 'easy';
  const topic = req.query.topic || 'React';

  const prompt = `Generate 5 ${level} MCQs on ${topic} in JSON format with correct flags.`;

  const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
  });

  res.json(JSON.parse(response.choices[0].message.content));
});

app.listen(5000, () => console.log('Server running'));
