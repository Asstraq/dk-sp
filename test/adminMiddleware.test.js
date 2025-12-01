require('dotenv').config({ path: '.env.test' });

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const userModel = require('../models/userModel');

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Admin Middleware', () => {
  let adminToken;
  let userToken;

  beforeEach(async () => {
    await userModel.deleteMany({});

    // Create admin user
    const adminRes = await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'admin',
        email: 'admin@example.com',
        password: 'adminpass',
        role: 'admin',
        answer: 'admin answer',
      });

    const adminLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@example.com',
        password: 'adminpass',
      });
    adminToken = adminLogin.body.token;

    // Create regular user
    const userRes = await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'user',
        email: 'user@example.com',
        password: 'userpass',
        role: 'user',
        answer: 'user answer',
      });

    const userLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'user@example.com',
        password: 'userpass',
      });
    userToken = userLogin.body.token;
  });

  it('should allow admin to access admin-only route', async () => {
    const res = await request(app)
      .get('/api/v1/user/getAll')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.users)).toBe(true);
  });

  it('should deny non-admin access to admin-only route', async () => {
    const res = await request(app)
      .get('/api/v1/user/getAll')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(403);
    expect(res.body.message).toBe('Only admin access');
  });

  it('should deny unauthenticated access to admin-only route', async () => {
    const res = await request(app)
      .get('/api/v1/user/getAll');

    expect(res.statusCode).toBe(401);
  });
});
