const express = require('express');
const router = express.Router();
const tallerController = require('../controllers/taller.controller');

router.get('/', tallerController.getTalleres);
router.get('/:id', tallerController.getTallerById);
router.post('/:id/inscribir', tallerController.inscribirTaller);

module.exports = router;
