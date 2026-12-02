require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Taller = require('./models/taller.model');

const seedTaller = async () => {
  try {
    await connectDB();

    // Crear una fecha válida en el futuro (30 días a partir de hoy)
    const fechaTaller = new Date();
    fechaTaller.setDate(fechaTaller.getDate() + 30);

    const nuevoTaller = new Taller({
      titulo: 'Introducción a Desarrollo Web Full Stack',
      descripcion: 'Aprende los fundamentos de HTML, CSS, JavaScript y Node.js para crear aplicaciones web modernas desde cero.',
      capacidadMaxima: 25,
      fecha: fechaTaller
    });

    const tallerGuardado = await nuevoTaller.save();
    console.log('✅ Taller de prueba insertado exitosamente:');
    console.log(tallerGuardado);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error al insertar el taller de prueba:', error);
    process.exit(1);
  }
};

seedTaller();
