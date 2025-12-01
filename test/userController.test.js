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

describe('User Controller', () => {
  let adminToken;
  let userToken;
  let userId;

  beforeEach(async () => {
    await userModel.deleteMany({});

    // Create admin user
    await request(app)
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
    userId = userLogin.body.user._id;
  });

  it('should get user profile', async () => {
    const res = await request(app)
      .get('/api/v1/user/getUser')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.user.username).toBe('user');
  });

  it('should allow user to update own profile', async () => {
    const res = await request(app)
      .put('/api/v1/user/updateUser')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ username: 'updateduser' });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('User updated succesfully');
  });

  it('should allow admin to get all users', async () => {
    const res = await request(app)
      .get('/api/v1/user/getAll')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.users)).toBe(true);
    expect(res.body.users.length).toBeGreaterThan(0);
  });

  it('should allow admin to update any user', async () => {
    const res = await request(app)
      .put(`/api/v1/user/update/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ username: 'adminupdated' });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('User updated successfully');
  });

  it('should allow user to delete own account', async () => {
    const res = await request(app)
      .delete('/api/v1/user/deleteUser')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Votre compte a été supprimé avec succès');
  });

  it('should allow admin to delete any user', async () => {
    const res = await request(app)
      .delete(`/api/v1/user/delete/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('User deleted successfully');
  });

  it('should deny user from updating another user', async () => {
    const anotherUser = await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'another',
        email: 'another@example.com',
        password: 'pass',
        role: 'user',
        answer: 'answer',
      });

    const res = await request(app)
      .put(`/api/v1/user/update/${anotherUser.body.user._id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ username: 'hacked' });

    expect(res.statusCode).toBe(403);
    expect(res.body.message).toBe('Access denied');
  });
});
