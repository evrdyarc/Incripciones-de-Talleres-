const tallerService = require('../services/taller.service');

class TallerController {
  async getTalleres(req, res, next) {
    try {
      const talleres = await tallerService.obtenerTalleres();
      return res.status(200).json({
        success: true,
        data: talleres
      });
    } catch (error) {
      next(error);
    }
  }

  async getTallerById(req, res, next) {
    try {
      const { id } = req.params;
      const taller = await tallerService.obtenerTallerPorId(id);
      return res.status(200).json({
        success: true,
        data: taller
      });
    } catch (error) {
      next(error);
    }
  }

  async inscribirTaller(req, res, next) {
    try {
      const { id } = req.params;
      const { nombre, email } = req.body;

      if (!nombre || !email) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Nombre y email son obligatorios'
          }
        });
      }

      const tallerActualizado = await tallerService.inscribirUsuario(id, { nombre, email });
      return res.status(201).json({
        success: true,
        data: tallerActualizado,
        message: 'Inscripción realizada con éxito'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TallerController();
