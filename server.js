const express = require("express");
const cors = require("cors");

const app = express();

// google.com
//array. string
// CORS
// app.use(cors({ origin: ['https://abc.com', 'https://xyz.com'] }));
// app.use(cors({ origin: 'https://xyz.com' }));
app.use(cors({ origin: '*' })); // allow all origin

app.get("/", (req, res) => {
    res.send("Test Route");
})

app.get("/api", (req, res) => {
    res.send("This is API Test Route");
})

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is Running on http://localhost:${PORT}`);
});

module.exports = app;