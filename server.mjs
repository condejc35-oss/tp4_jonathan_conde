import express from 'express';
import { obtenerSuperheroePorIdController, buscarSuperheroePorAtributoController, obtenerSuperheroesMayoresDe30Controller } from './controllers/superheroesController.mjs';

const app = express();
const PORT = 3005;

//Rutas
app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controller);
app.get('/superheroes/id/:id', obtenerSuperheroePorIdController);
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroePorAtributoController);

//Levantar servidor en puerto 3005
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
})