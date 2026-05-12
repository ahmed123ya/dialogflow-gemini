require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/webhook", async (req, res) => {
  try {

    const userMessage =
      req.body.queryResult.queryText;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(userMessage);

    const response =
      result.response.text();

    res.json({
      fulfillmentText: response,
    });

  } catch (error) {

    console.log(error);

    res.json({
      fulfillmentText:
        "Error connecting to Gemini API",
    });

  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});