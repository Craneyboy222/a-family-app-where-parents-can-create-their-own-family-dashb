import { getUserById, updateUser } from '../../src/services/userService';
import { testRequest, testResponse } from '../test-utils/tests';

describe('User Service', () => {
  it('should retrieve user by ID', async () => {
    const req = testRequest({ params: { id: '1' } });
    const res = testResponse();
    await getUserById(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  it('should update user information', async () => {
    const req = testRequest({ params: { id: '1' }, body: { name: 'Updated User' } });
    const res = testResponse();
    await updateUser(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
  });
});