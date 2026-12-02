const Taller = require('../models/taller.model');

class TallerService {
  async obtenerTalleres() {
    const talleres = await Taller.find({});
    return talleres;
  }

  async obtenerTallerPorId(id) {
    const taller = await Taller.findById(id);
    if (!taller) {
      const error = new Error('Taller no encontrado');
      error.statusCode = 404;
      error.code = 'TALLER_NOT_FOUND';
      throw error;
    }
    return taller;
  }

  async inscribirUsuario(tallerId, datosInscripto) {
    const taller = await Taller.findById(tallerId);
    if (!taller) {
      const error = new Error('Taller no encontrado');
      error.statusCode = 404;
      error.code = 'TALLER_NOT_FOUND';
      throw error;
    }

    // Verificar si ya está inscripto por email
    const yaInscripto = taller.inscriptos.some(
      (inscripto) => inscripto.email === datosInscripto.email
    );
    if (yaInscripto) {
      const error = new Error('El usuario ya se encuentra inscripto en este taller');
      error.statusCode = 400;
      error.code = 'ALREADY_REGISTERED';
      throw error;
    }

    // Verificar capacidad máxima
    if (taller.inscriptos.length >= taller.capacidadMaxima) {
      const error = new Error('El taller ha alcanzado su capacidad máxima');
      error.statusCode = 400;
      error.code = 'WORKSHOP_FULL';
      throw error;
    }

    taller.inscriptos.push(datosInscripto);
    await taller.save();
    return taller;
  }
}

module.exports = new TallerService();
