const mongoose = require('mongoose');

const proyectoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  imagen: { type: String, required: true }, // nombre del archivo de imagen
  categoria: { type: String, required: true }, // Portafolio, Hobbies
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' } // Relación con el modelo Usuario
});

module.exports = mongoose.model('Proyecto', proyectoSchema);
