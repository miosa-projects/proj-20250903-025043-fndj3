const request = require('supertest');
const { app } = require('../app');

describe('Chat Endpoints', () => {
  let token;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'testuser', password: 'password123' });
    token = res.body.token;
  });

  it('should fetch messages', async () => {
    const res = await request(app)
      .get('/api/chat/messages')
      .set('Authorization', `Bearer ${token}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});