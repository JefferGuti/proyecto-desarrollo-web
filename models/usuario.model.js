const mongoose = require('mongoose');

const proyectoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  imagen: { type: String, required: true }, // nombre del archivo
  categoria: { type: String, required: true }, // Portafolio, Hobbies.
  fecha: { type: Date, default: Date.now },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' }
});

module.exports = mongoose.model('Proyecto', proyectoSchema);
