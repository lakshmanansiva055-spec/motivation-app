Aconst express = require("express");
const app = express();
const port = 3000;

const quotes = [
  "Believe you can and you're halfway there.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it.",
  "Don’t stop when you’re tired. Stop when you’re done."
];

app.get("/", (req, res) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.send(`
    <h1 style="text-align:center; margin-top:50px;">
      ✨ ${randomQuote} ✨
    </h1>
  `);
});

app.listen(port, () => {
  console.log(🚀 Motivation Quotes App running at http://localhost:${port});
});
