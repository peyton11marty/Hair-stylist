
const express = require("express");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Open the website
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Send a prompt to AI
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Please enter a prompt."
      });
    }

    const response = await client.responses.create({
      model: "gpt-6-luna",
      input: prompt
    });

    res.json({
      result: response.output_text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log(`The Social Stylist is running at http://localhost:${PORT}`);
});
