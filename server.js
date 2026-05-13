const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static(__dirname));
let dataArray = [];
// CREATE
app.post("/add", (req, res) => {
    const value = req.body.value;
    dataArray.push(value);
    res.json(dataArray);
});
// READ
app.get("/data", (req, res) => {
    res.json(dataArray);
});
// UPDATE
app.put("/update/:index", (req, res) => {
    const index = req.params.index;
    const newValue = req.body.value;
    dataArray[index] = newValue;
    res.json(dataArray);
});
// DELETE
app.delete("/delete/:index", (req, res) => {
    const index = req.params.index;
    dataArray.splice(index, 1);
    res.json(dataArray);
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});