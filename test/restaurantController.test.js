require('dotenv').config({ path: '.env.test' });

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const userModel = require('../models/userModel');
const restaurantModel = require('../models/restaurantModel');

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

describe('Restaurant Controller', () => {
  let adminToken;
  let userToken;
  let restaurantId;

  beforeEach(async () => {
    await userModel.deleteMany({});
    await restaurantModel.deleteMany({});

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
    await request(app)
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

    // Create a restaurant for testing
    const res = await request(app)
      .post('/api/v1/restaurant/create')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Test Restaurant',
        address: '123 Test St',
        phone: '123-456-7890',
        opening_hours: '9am-9pm',
      });
    restaurantId = res.body.restaurant._id;
  });

  it('should allow admin to create restaurant', async () => {
    const res = await request(app)
      .post('/api/v1/restaurant/create')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'New Restaurant',
        address: '456 New St',
        phone: '987-654-3210',
        opening_hours: '10am-10pm',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('New Restaurant Created successfully');
  });

  it('should deny non-admin from creating restaurant', async () => {
    const res = await request(app)
      .post('/api/v1/restaurant/create')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: 'User Restaurant',
        address: '789 User St',
        phone: '555-555-5555',
        opening_hours: '8am-8pm',
      });

    expect(res.statusCode).toBe(403);
  });

  it('should get all restaurants publicly', async () => {
    const res = await request(app)
      .get('/api/v1/restaurant/getAll');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.restaurants)).toBe(true);
  });

  it('should get restaurant by ID publicly', async () => {
    const res = await request(app)
      .get(`/api/v1/restaurant/get/${restaurantId}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.restaurant.name).toBe('Test Restaurant');
  });

  it('should allow admin to update restaurant', async () => {
    const res = await request(app)
      .put(`/api/v1/restaurant/update/${restaurantId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Updated Restaurant' });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Restaurant updated successfully');
  });

  it('should deny non-admin from updating restaurant', async () => {
    const res = await request(app)
      .put(`/api/v1/restaurant/update/${restaurantId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ name: 'Hacked Restaurant' });

    expect(res.statusCode).toBe(403);
  });

  it('should allow admin to delete restaurant', async () => {
    const res = await request(app)
      .delete(`/api/v1/restaurant/delete/${restaurantId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Restaurant Deleted Successfully');
  });

  it('should deny non-admin from deleting restaurant', async () => {
    const res = await request(app)
      .delete(`/api/v1/restaurant/delete/${restaurantId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(403);
  });
});
