// test/authController.test.js
require('dotenv').config({ path: '.env.test' }); 

const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../app');
const userModel = require('../models/userModel'); 

// database connection
beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URI_TEST, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }
});

//  clean the database
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Auth Routes', () => {
  // Clear the User collection before each test to ensure a clean state
  beforeEach(async () => {
    await userModel.deleteMany({});
  });

  it('should register a user', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'newuser',
        email: 'newuser@example.com',
        password: '123456',
        role: 'user',
        answer: 'My secret answer', // <--- ADDED REQUIRED 'answer' FIELD
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('user');
    expect(res.body.user).toHaveProperty('username', 'newuser');
    expect(res.body.user).toHaveProperty('email', 'newuser@example.com');
    expect(res.body.user).not.toHaveProperty('password');
  });

  it('should login a user', async () => {
    // First, register a user to ensure one exists for login
    await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'existinguser',
        email: 'existinguser@example.com',
        password: '123456',
        role: 'user',
        answer: 'My secret answer',
      });

    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'existinguser@example.com',
        password: '123456',
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token');
    expect(typeof res.body.token).toBe('string');
    expect(res.body.token.length).toBeGreaterThan(0);
  });

  it('should not register a user with an existing email', async () => {
    // Register the first user
    await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'userone',
        email: 'duplicate@example.com',
        password: 'password123',
        role: 'user',
        answer: 'Secret One', // <--- ADDED REQUIRED 'answer' FIELD
      });

    // Try to register a second user with the same email
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'usertwo',
        email: 'duplicate@example.com',
        password: 'password456',
        role: 'user',
        answer: 'Secret Two', // <--- ADDED REQUIRED 'answer' FIELD
      });

    expect(res.statusCode).toBe(400); // Expect a 400 for duplicate email
    expect(res.body).toHaveProperty('message');
    // Adjust message if needed:
    // expect(res.body.message).toBe('Email already registered');
  });

  it('should not login with incorrect password', async () => {
    // Register a user first
    await request(app)
      .post('/api/v1/auth/register')
      .send({
        username: 'testlogin',
        email: 'testlogin@example.com',
        password: 'correctpassword',
        role: 'user',
        answer: 'My answer', // <--- ADDED REQUIRED 'answer' FIELD
      });

    // Attempt to log in with an incorrect password
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'testlogin@example.com',
        password: 'wrongpassword',
      });

    expect(res.statusCode).toBe(400); // Or 401, depending on your implementation
    expect(res.body).toHaveProperty('message');
    // Adjust message if needed:
    // expect(res.body.message).toBe('Invalid credentials');
  });

  it('should not login with unregistered email', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'anypassword',
      });

    expect(res.statusCode).toBe(400); // Or 401, depending on your implementation
    expect(res.body).toHaveProperty('message');
    // Adjust message if needed:
    // expect(res.body.message).toBe('User not found');
  });
});