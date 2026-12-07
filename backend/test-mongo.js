require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;
console.log('Intentando conectar a MongoDB con URI:', uri ? uri.replace(/:([^:@]+)@/, ':****@') : 'URI no encontrada');

mongoose.connect(uri, {
  serverSelectionTimeoutMS: 5000
})
.then(() => {
  console.log('¡Conexión exitosa a MongoDB!');
  process.exit(0);
})
.catch((err) => {
  console.error('Error detallado de conexión a MongoDB:');
  console.error(err);
  process.exit(1);
});
