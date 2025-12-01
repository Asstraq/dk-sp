require('dotenv').config({ path: '.env.test' });
const authMiddleware = require("../middleware/authMiddleware");
const userModel = require("../models/userModel");
const JWT = require("jsonwebtoken");

describe("Auth Middleware", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  // test/authMiddleware.test.js
test("blocks requests without token", async () => {
  const req = {
    headers: {},
  };
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  };
  const next = jest.fn();

  await authMiddleware(req, res, next);

  expect(res.status).toHaveBeenCalledWith(401);
  expect(res.json).toHaveBeenCalledWith({ success: false, message: "Access Denied: No Token Provided" });
  expect(next).not.toHaveBeenCalled();
});

  test("calls next with valid token", async () => {
    const mockUser = { _id: "123", email: "test@example.com" };
    jest.spyOn(JWT, "verify").mockReturnValue({ _id: mockUser._id });

    const req = { headers: { authorization: "Bearer validtoken" } };
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const next = jest.fn();

    await authMiddleware(req, res, next);

    expect(req.userId).toBe(mockUser._id);
    expect(next).toHaveBeenCalled();
  });
});
