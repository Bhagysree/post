// app.js (ES Modules)
import express from "express";

// 1) Initialize app
const app = express();
// 3) Middleware to parse JSON bodies from the client
//    This is REQUIRED for POST/PUT/PATCH with JSON payloads

// app.use express.json();
app.use (express.json());

// 2) PORT setup (ENV with fallback)
const PORT = 5001;

// 3) Middleware to parse JSON bodies from the client
//    This is REQUIRED for POST/PUT/PATCH with JSON payloads


// 4) Simple GET to verify server is running
app.get("/", (req, res) => {
  res.send("hello world");
});



// 6) POST API: /register
//    - Reads JSON from req.body (requires express.json())
//    - Logs it to terminal
//    - Responds with created data
app.post("/register", (req, res) => {
  let userData = req.body; // { name, email, password, ... }

  console.log(userData);
  res.json(userData); // Respond with the same data

});

// 7) Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});