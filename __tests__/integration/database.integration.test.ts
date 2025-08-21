import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  it('should retrieve a list of families', async () => {
    const res = await request(app).get('/api/families');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it('should create a new family', async () => {
    const res = await request(app)
      .post('/api/families')
      .send({ FamilyName: 'Johnson' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('FamilyName', 'Johnson');
  });
});