import request from 'supertest';
import app from '../src/app.js';
import mongoose from 'mongoose';
import User from '../src/models/user.model.js';
import config from '../src/config/index.js';

async function createAndLoginUser(userData) {
  const res = await request(app).post('/api/v1/auth/register').send(userData);
  return { token: res.body.data.token, user: res.body.data.user };
}

describe('User Endpoints', () => {
  const validUser = {
    name: 'Test User',
    email: 'testuser@example.com',
    password: 'password123',
  };

  describe('GET /api/v1/users', () => {
    it('should get all users when authenticated', async () => {
      const { token } = await createAndLoginUser(validUser);
      const res = await request(app)
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data.users)).toBe(true);
    });

    it('should not get users without auth', async () => {
      const res = await request(app).get('/api/v1/users');
      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/v1/users/:id', () => {
    it('should get user by id', async () => {
      const { token, user } = await createAndLoginUser(validUser);
      const res = await request(app)
        .get(`/api/v1/users/${user._id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.data._id).toBe(user._id);
    });

    it('should return 404 for non-existent id', async () => {
      const { token } = await createAndLoginUser(validUser);
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app)
        .get(`/api/v1/users/${fakeId}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(404);
    });
  });

  describe('PUT /api/v1/users/:id', () => {
    it('should update user', async () => {
      const { token, user } = await createAndLoginUser(validUser);
      const res = await request(app)
        .put(`/api/v1/users/${user._id}`)
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Updated Name' });
      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe('Updated Name');
    });
  });

  describe('DELETE /api/v1/users/:id', () => {
    it('should not allow regular user to delete user (403 Forbidden)', async () => {
      const { token, user } = await createAndLoginUser(validUser);
      const res = await request(app)
        .delete(`/api/v1/users/${user._id}`)
        .set('Authorization', `Bearer ${token}`);
      expect(res.status).toBe(403);
    });

    it('should allow admin user to delete user', async () => {
      const { user } = await createAndLoginUser(validUser);

      // Create admin user
      const adminUser = {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
      };
      const { token: adminToken } = await createAndLoginUser(adminUser);
      await User.updateOne({ email: adminUser.email }, { role: 'admin' });

      const res = await request(app)
        .delete(`/api/v1/users/${user._id}`)
        .set('Authorization', `Bearer ${adminToken}`);
      expect(res.status).toBe(200);

      const checkUser = await User.findById(user._id);
      expect(checkUser).toBeNull();
    });
  });
});
