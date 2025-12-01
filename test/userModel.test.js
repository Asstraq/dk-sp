require('dotenv').config({ path: '.env.test' });
const mongoose = require('mongoose');
const userModel = require('../models/userModel'); // Adjust path as necessary

//  database connection
beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST);
});

afterEach(async () => {
    // Clean up after each test to ensure isolation
    await userModel.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("User Model", () => {
  test("should create a valid user", async () => {
    const user = new userModel({
      username: "testuser",
      email: "test@example.com",
      password: "password123",
      answer: "My pet's name", 
    });
    await user.save(); // This will now pass validation if 'answer' is the only missing field.

    expect(user.username).toBe("testuser");
    expect(user.email).toBe("test@example.com");
    expect(user.answer).toBe("My pet's name");
    // Ensure the password is hashed
    expect(user.password).not.toBe("password123");
    expect(typeof user.password).toBe("string");
    expect(user.password.length).toBeGreaterThan(0);

    // Check if password is hashed 
    expect(user.password.startsWith('$2')).toBe(true);

  }, 10000); // Increased timeout as previously suggested
});