import request from 'supertest';
import app from '../../src/app';

describe('User Integration', () => {
  it('should update user and retrieve updated information', async () => {
    const updateRes = await request(app).put('/api/users/1').send({ name: 'Updated Name' });
    expect(updateRes.statusCode).toEqual(200);

    const getRes = await request(app).get('/api/users/1');
    expect(getRes.statusCode).toEqual(200);
    expect(getRes.body.name).toEqual('Updated Name');
  });
});