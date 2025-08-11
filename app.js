const express = require('express');
const app = express();

app.get("/", (req,res) => {
    console.log("Hello World");
    res.send("inicio");
})

app.get("/route1", (req,res) => {
    console.log("Hello World");
    const ruta = req.url // req.url obtiene la ruta desde la cual se ha hecho la petición en el servidor
    res.send('La ruta es: ' + ruta);
})

app.listen(3000, () => {
    console.log("Heyyy escuchando puerto 3000")
}) 
