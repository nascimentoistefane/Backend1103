const express = require("express")
const app = express.Router();

app.get("/teste", (req, res) =>{
    res.send("Prota de teste do nodemon")
})

module.exports = app