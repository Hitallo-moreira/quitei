import express from "express";

const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.use(express.json());

app.get("/api/participants", (_req, res) => {
  res.json([{ id: "1", name: 'Alice' }]);
});

app.get('/health', (_req, res) => {
  res.status(200).json({ message: 'ok'});
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
