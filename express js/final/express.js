
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// return "Satellite link active"
app.get('/', (req, res) => {
  res.send("Satellite link active");
});

// Add routes
// GET /status → { status: "online" }
app.get('/status', (req, res) => {
  res.json({ status: "online" });
});

// GET /telemetry → sample JSON
app.get('/telemetry', (req, res) => {
  const Telemetry = {
    temperature: 24,
    voltage: 3.7,
    pressure: 30,
    altitude: 4
  };
  res.json(Telemetry);
});

// POST /telemetry → log body data
app.post('/telemetry', (req, res) => {
  const bData = req.body;
  console.log("Received telemetry:", bData);
  res.json({ message: "Telemetry received", data: bData });
});

//print the link in console to access frm console
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
