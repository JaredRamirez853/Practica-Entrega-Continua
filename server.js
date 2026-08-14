const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>¡Hola Mundo!</h1>
        <p>Esta aplicación fue creada para la práctica de Entrega Continua.</p>
        <p>Ejecutándose con Node.js, Express y Docker.</p>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});