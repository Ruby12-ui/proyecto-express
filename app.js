const express = require('express');
const app = express();

require('dotenv').config();

// Importar rutas
const usuarios = require('./routes/usuarios');

// Configuración EJS
app.set('view engine', 'ejs');

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Carpeta pública
app.use(express.static('public'));

// Ruta usuarios
app.use('/usuarios', usuarios);

// Ruta principal
app.get('/', (req, res) => {
    res.render('index');
});

// Servidor
app.listen(process.env.PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor ejecutándose en puerto ${process.env.PORT}`);
});
