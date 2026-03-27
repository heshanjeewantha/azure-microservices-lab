const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/message", (req, res) => {
  res.json({ message: "Hello from Azure Microservice 🚀" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
});
