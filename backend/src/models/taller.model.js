const mongoose = require('mongoose');

const inscriptoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre del inscripto es obligatorio']
  },
  email: {
    type: String,
    required: [true, 'El email del inscripto es obligatorio'],
    match: [/^\S+@\S+\.\S+$/, 'Por favor ingrese un email válido']
  },
  fechaInscripcion: {
    type: Date,
    default: Date.now
  }
});

const tallerSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título del taller es obligatorio'],
    trim: true
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción del taller es obligatoria']
  },
  capacidadMaxima: {
    type: Number,
    required: [true, 'La capacidad máxima es obligatoria'],
    min: [1, 'La capacidad máxima debe ser al menos 1']
  },
  fecha: {
    type: Date,
    required: [true, 'La fecha del taller es obligatoria']
  },
  inscriptos: [inscriptoSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('Taller', tallerSchema);
