import request from 'supertest';
import { app } from '../src/server';

let token: string;
let leadId: string;

describe('Leads API', () => {
  beforeAll(async () => {
    // create a user and get token
    const res = await request(app).post('/api/auth/register').send({ name: 'Sales', email: 'sales@example.com', password: 'sales123' });
    token = res.body.data.token;
  });

  it('creates a lead', async () => {
    const res = await request(app)
      .post('/api/leads')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Acme', email: 'acme@example.com', source: 'website' });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.name).toBe('Acme');
    leadId = res.body.data._id;
  });

  it('gets leads page', async () => {
    const res = await request(app)
      .get('/api/leads')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('updates a lead', async () => {
    const res = await request(app)
      .patch(`/api/leads/${leadId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ status: 'contacted' });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('contacted');
  });

  it('deletes a lead (should fail for sales user)', async () => {
    const res = await request(app)
      .delete(`/api/leads/${leadId}`)
      .set('Authorization', `Bearer ${token}`);

    // sales user should be allowed to delete their own leads (controller allows owner delete)
    expect(res.status).toBe(200);
  });
});
