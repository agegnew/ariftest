import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.js";
import { usersRouter } from "./routes/users.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/health", healthRouter);
app.use("/users", usersRouter);

app.get("/", (_req, res) => {
  res.json({
    name: "Arif API",
    version: "0.1.0",
    status: "running",
  });
});

app.listen(port, () => {
  console.log(`Arif API running on http://localhost:${port}`);
});
