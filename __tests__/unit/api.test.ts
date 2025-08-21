import request from 'supertest';
import app from '../../src/app';

describe('API Endpoints', () => {
  it('GET /api/families should return list of families', async () => {
    const res = await request(app).get('/api/families');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('families');
  });

  it('POST /api/families should create a new family', async () => {
    const res = await request(app).post('/api/families').send({ familyName: 'Test Family' });
    expect(res.statusCode).toEqual(201);
  });
});