const express = require("express")
const app = express.Router();
app.use(express.json())

let usuario = [
    {
        id: 1,
        nome: "Nivaldo",
        email:"nivaldo@gmail.com"
    },
    {
        id: 2,
        nome: "Gabriel",
        email:"gabriel@gmail.com"
    }
]
app.get("/usuario", (req, res) => {
    res.json(usuario)
})

app.get("/usuario/:id", (req, res) => {
    const id = req.params.id
    const objetoUsuario = usuario.find(item => item.id == id)
    res.json(objetoUsuario)
})

app.post("/usuario",  (req, res) =>{
    const {nome, email} = req.body
    const objetoUsuario = {id: usuario.length + 1, nome, email}
    usuario.push(objetoUsuario)
    res.status(201).json({resposta: "Usuário inserido com sucesso!"})
})

app.get("/inicio", (req, res) =>{
    res.send("PÁGINA INICIAL")
})
app.post
module.exports = app