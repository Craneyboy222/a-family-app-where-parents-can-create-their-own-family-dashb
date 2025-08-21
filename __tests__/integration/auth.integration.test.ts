import request from 'supertest';
import app from '../../src/app';

describe('Auth Integration', () => {
  it('should register and login a user', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({ email: 'inttest@example.com', password: 'password123', name: 'Integration Test' });
    expect(registerRes.statusCode).toEqual(201);

    const loginRes = await request(app).post('/api/auth/login').send({ email: 'inttest@example.com', password: 'password123' });
    expect(loginRes.statusCode).toEqual(200);
    expect(loginRes.body).toHaveProperty('token');
  });
});