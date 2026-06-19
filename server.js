const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ status: "online", name: "shift backend" });
});

app.get("/games", (req, res) => {
    res.json([
        { id: 1, name: "Test Game" }
    ]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running");
});
