require('dotenv').config({ path: '.env.test' });

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const userModel = require('../models/userModel');
const restaurantModel = require('../models/restaurantModel');
const menuModel = require('../models/menuModel');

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

describe('Menu Controller', () => {
  let adminToken;
  let userToken;
  let restaurantId;
  let menuId;

  beforeEach(async () => {
    await userModel.deleteMany({});
    await restaurantModel.deleteMany({});
    await menuModel.deleteMany({});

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

    // Create a restaurant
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

    // Create a menu
    const menuRes = await request(app)
      .post('/api/v1/menus/create')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        restaurant_id: restaurantId,
        name: 'Test Menu',
        description: 'Test description',
        price: 10.99,
        category: 'main',
      });
    menuId = menuRes.body.menu._id;
  });

  it('should allow admin to create menu', async () => {
    const res = await request(app)
      .post('/api/v1/menus/create')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        restaurant_id: restaurantId,
        name: 'New Menu',
        description: 'New description',
        price: 15.99,
        category: 'dessert',
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('Menu created successfully');
  });

  it('should deny non-admin from creating menu', async () => {
    const res = await request(app)
      .post('/api/v1/menus/create')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        restaurant_id: restaurantId,
        name: 'User Menu',
        price: 5.99,
      });

    expect(res.statusCode).toBe(403);
  });

  it('should get all menus publicly', async () => {
    const res = await request(app)
      .get('/api/v1/menus/getAll');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.menus)).toBe(true);
  });

  it('should allow admin to update menu', async () => {
    const res = await request(app)
      .put(`/api/v1/menus/update/${menuId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Updated Menu' });

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Menu updated successfully');
  });

  it('should deny non-admin from updating menu', async () => {
    const res = await request(app)
      .put(`/api/v1/menus/update/${menuId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ name: 'Hacked Menu' });

    expect(res.statusCode).toBe(403);
  });

  it('should allow admin to delete menu', async () => {
    const res = await request(app)
      .delete(`/api/v1/menus/delete/${menuId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Menu deleted successfuly');
  });

  it('should deny non-admin from deleting menu', async () => {
    const res = await request(app)
      .delete(`/api/v1/menus/delete/${menuId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(403);
  });
});
