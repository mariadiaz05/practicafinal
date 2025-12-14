const request = require('supertest');
const app = require('../app');

describe('GET /', () => {
  it('Debe retornar Hola Mundo DevOps CI/CD', async () => {
    const res = await request(app).get('/');
    expect(res.text).toBe('Hola Mundo DevOps CI/CD');
  });
});
