const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json({ limit: "1mb" }));

const dir = path.join(__dirname, "requests");
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

// Counters for each endpoint
const counters = {
  countries: 0,
  postcodes: 0,
  streets: 0,
  houses: 0,
};

function makeHandler(type) {
  return (req, res) => {
    const payload = req.body ?? {};
    const reqNumber = counters[type]++;
    const fname = `${type}_${reqNumber}.json`;
    const full = path.join(dir, fname);

    fs.writeFileSync(full, JSON.stringify(payload, null, 2), "utf-8");
    res.status(201).json({ status: "ok", saved_as: `requests/${fname}` });
  };
}

// Add any additional endpoints as needed
app.post("/api/ingestion", makeHandler("ingestion"));
app.post("/rest/import", makeHandler("import"));

app.listen(3000, () => console.log("Listening on http://localhost:3000"));
