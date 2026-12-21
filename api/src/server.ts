import express from "express";
import type { Participant } from "@quitei/shared";

const app = express();
const PORT = Number(process.env.PORT) || 3333;
const participants: Participant[] = [
  { id: "f77883a0-2820-4c63-a4c8-8bea4f14dd73", name: "Alice" },
  { id: "ae8c6633-4d20-4492-b794-a2e291866f02", name: "Bob" },
  { id: "52163155-f40c-47cb-9c55-83988f57b8ba", name: "Charlie" },
];

app.use(express.json());

app.get("/api/participants", (_req, res) => {
  res.json(participants);
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
