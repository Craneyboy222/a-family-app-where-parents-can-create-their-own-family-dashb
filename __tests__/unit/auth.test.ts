import { loginUser, registerUser } from '../../src/services/authService';
import { testRequest, testResponse } from '../test-utils/tests';

describe('Authentication Service', () => {
  it('should login user with correct credentials', async () => {
    const req = testRequest({ body: { email: 'test@example.com', password: 'password123' } });
    const res = testResponse();
    await loginUser(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('should not login user with incorrect credentials', async () => {
    const req = testRequest({ body: { email: 'test@example.com', password: 'wrongpassword' } });
    const res = testResponse();
    await loginUser(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it('should register a new user', async () => {
    const req = testRequest({ body: { email: 'newuser@example.com', password: 'password123', name: 'New User' } });
    const res = testResponse();
    await registerUser(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
  });
});