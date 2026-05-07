const express = require('express');
const router = express.Router();

const db = require('../config/db');

// MOSTRAR USUARIOS
router.get('/', (req, res) => {

    db.query('SELECT * FROM usuarios', (err, result) => {

        if(err){
            console.log(err);
            return res.send('Error');
        }

        res.render('usuarios', {
            usuarios: result
        });

    });

});

// AGREGAR USUARIO
router.post('/agregar', (req, res) => {

    const { nombre, correo } = req.body;

    const sql = 'INSERT INTO usuarios(nombre, correo) VALUES (?, ?)';

    db.query(sql, [nombre, correo], (err, result) => {

        if(err){
            console.log(err);
            return res.send('Error al agregar');
        }

        res.redirect('/usuarios');

    });

});

// ELIMINAR USUARIO
router.get('/eliminar/:id', (req, res) => {

    const id = req.params.id;

    db.query('DELETE FROM usuarios WHERE id = ?', [id], (err, result) => {

        if(err){
            console.log(err);
            return res.send('Error al eliminar');
        }

        res.redirect('/usuarios');

    });

});

module.exports = router;
