const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../../src/app');
const Taller = require('../../src/models/taller.model');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

afterEach(async () => {
  await Taller.deleteMany({});
});

describe('Talleres API Integration Tests', () => {
  test('GET /api/talleres - should return all workshops', async () => {
    await Taller.create({
      titulo: 'Taller de React',
      descripcion: 'Aprende React desde cero',
      capacidadMaxima: 2,
      fecha: new Date('2026-05-01')
    });

    const res = await request(app).get('/api/talleres');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBe(1);
    expect(res.body.data[0].titulo).toBe('Taller de React');
  });

  test('POST /api/talleres/:id/inscribir - should register user successfully', async () => {
    const taller = await Taller.create({
      titulo: 'Taller de Node.js',
      descripcion: 'Backend con Node y Express',
      capacidadMaxima: 2,
      fecha: new Date('2026-06-01')
    });

    const res = await request(app)
      .post(`/api/talleres/${taller._id}/inscribir`)
      .send({ nombre: 'Juan Pérez', email: 'juan@example.com' });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.inscriptos.length).toBe(1);
    expect(res.body.data.inscriptos[0].email).toBe('juan@example.com');
  });

  test('POST /api/talleres/:id/inscribir - should return 404 if workshop does not exist', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app)
      .post(`/api/talleres/${fakeId}/inscribir`)
      .send({ nombre: 'Ana Gómez', email: 'ana@example.com' });

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('TALLER_NOT_FOUND');
  });

  test('POST /api/talleres/:id/inscribir - should return 400 if workshop is full', async () => {
    const taller = await Taller.create({
      titulo: 'Taller Full',
      descripcion: 'Taller sin cupos',
      capacidadMaxima: 1,
      fecha: new Date('2026-07-01'),
      inscriptos: [{ nombre: 'Ocupado Uno', email: 'ocupado1@example.com' }]
    });

    const res = await request(app)
      .post(`/api/talleres/${taller._id}/inscribir`)
      .send({ nombre: 'Nuevo Usuario', email: 'nuevo@example.com' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('WORKSHOP_FULL');
  });

  test('POST /api/talleres/:id/inscribir - should return 400 if user email is already registered', async () => {
    const taller = await Taller.create({
      titulo: 'Taller Duplicado',
      descripcion: 'Prueba duplicados',
      capacidadMaxima: 5,
      fecha: new Date('2026-08-01'),
      inscriptos: [{ nombre: 'Carlos Ruiz', email: 'carlos@example.com' }]
    });

    const res = await request(app)
      .post(`/api/talleres/${taller._id}/inscribir`)
      .send({ nombre: 'Carlos Ruiz', email: 'carlos@example.com' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('ALREADY_REGISTERED');
  });
});
