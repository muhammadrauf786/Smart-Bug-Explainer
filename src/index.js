require('dotenv').config();
const express = require('express');
const { OpenAI } = require('openai');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/bug', async (req, res) => {
    try {
        const { errorMsg } = req.body;
        const prompt = `Explain this bug and suggest a fix: ${errorMsg}`;
        const completion = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [{ role: 'user', content: prompt }],
        });

        res.json({ explanation: completion.choices[0].message.content });
    } catch (error) {
        res.status(500).json({ error: 'Failed to explain bug' });
    }
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
