import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.CPH_API_KEY || "DEFAULT_KEY";
let currentCPH = 0;

// Manager sends data here
app.post("/api/cph", (req, res) => {
  const key = req.header("x-api-key");

  if (!key || key !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { cph } = req.body;
  currentCPH = Number(cph || 0);

  res.json({ success: true, cph: currentCPH });
});

// Dashboard reads data here
app.get("/api/cph", (req, res) => {
  res.json({ cph: currentCPH });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`CPH API running on port ${port}`));
