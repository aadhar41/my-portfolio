import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';

import app from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import Profile from '../src/models/Profile.js';
import SkillGroup from '../src/models/SkillGroup.js';
import Experience from '../src/models/Experience.js';
import Project from '../src/models/Project.js';

const TEST_USER = 'test_admin_ci';
const TEST_PASS = 'CiTestPass@2026!';
let mongod;
let token = '';

before(async () => {
  mongod = await MongoMemoryServer.create();
  process.env.JWT_SECRET = 'ci_test_secret_key_for_hs256_signing_12345';
  process.env.ADMIN_USERNAME = TEST_USER;
  process.env.ADMIN_PASSWORD_HASH = await bcrypt.hash(TEST_PASS, 4);

  await connectDB(mongod.getUri());

  await Profile.create({
    singletonKey: 'main',
    name: 'Aadhar Gaur',
    role: 'Senior Backend & Full-Stack Developer',
    tagline: 'Building reliable APIs and web platforms.',
    location: 'Jaipur, India',
    email: 'aadhar41@gmail.com',
    about: ['10+ years of backend and full-stack experience.'],
    metrics: [{ value: '10+ yrs', label: 'Experience' }],
  });

  await SkillGroup.create({
    category: 'Backend',
    items: ['PHP 8', 'Laravel', 'Node.js'],
    order: 1,
  });

  await Experience.create({
    role: 'Senior Software Developer',
    company: 'S A Tech Software India Limited',
    startDate: new Date('2026-04-16'),
    endDate: new Date('2026-07-17'),
    summary: 'Backend engineering deliverables.',
    achievements: ['Delivered client modules on schedule.'],
    order: 1,
  });

  await Project.create({
    title: 'Sample Seed Project',
    slug: 'sample-seed-project',
    category: 'professional',
    summary: 'Seeded project for test verification.',
    technologies: ['Laravel', 'React'],
    featured: true,
    order: 1,
  });
});

after(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

describe('Public API Endpoints', () => {
  it('GET /api/health returns ok and connected db', async () => {
    const res = await request(app).get('/api/health').expect(200);
    assert.equal(res.body.status, 'ok');
    assert.equal(res.body.db, 'connected');
  });

  it('GET /api/profile returns singleton profile', async () => {
    const res = await request(app).get('/api/profile').expect(200);
    assert.equal(res.body.name, 'Aadhar Gaur');
    assert.equal(res.body.email, 'aadhar41@gmail.com');
  });

  it('GET /api/skills returns grouped map and ?format=list returns array', async () => {
    const mapRes = await request(app).get('/api/skills').expect(200);
    assert.deepEqual(mapRes.body.Backend, ['PHP 8', 'Laravel', 'Node.js']);

    const listRes = await request(app).get('/api/skills?format=list').expect(200);
    assert.ok(Array.isArray(listRes.body));
    assert.equal(listRes.body.length, 1);
  });

  it('GET /api/projects and GET /api/experience return arrays', async () => {
    const [projRes, expRes] = await Promise.all([
      request(app).get('/api/projects').expect(200),
      request(app).get('/api/experience').expect(200),
    ]);
    assert.equal(projRes.body.length, 1);
    assert.equal(expRes.body.length, 1);
  });

  it('GET /api/export/markdown and /api/export/pdf return downloadable files', async () => {
    const mdRes = await request(app).get('/api/export/markdown').expect(200);
    assert.match(mdRes.headers['content-type'], /text\/markdown/);
    assert.match(mdRes.text, /^# Aadhar Gaur/);

    const pdfRes = await request(app).get('/api/export/pdf').expect(200);
    assert.match(pdfRes.headers['content-type'], /application\/pdf/);
  });
});

describe('Auth & Protected Admin CRUD', () => {
  it('blocks unauthenticated requests to /api/admin/*', async () => {
    await request(app).post('/api/admin/projects').send({ title: 'Blocked' }).expect(401);
    await request(app).put('/api/admin/profile').send({ name: 'Blocked' }).expect(401);
  });

  it('rejects invalid credentials and issues JWT on valid login', async () => {
    await request(app)
      .post('/api/auth/login')
      .send({ username: TEST_USER, password: 'wrong-password' })
      .expect(401);

    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: TEST_USER, password: TEST_PASS })
      .expect(200);

    assert.ok(res.body.token);
    token = res.body.token;
  });

  it('creates, updates, and deletes a Project via /api/admin/projects', async () => {
    const createRes = await request(app)
      .post('/api/admin/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'CI Test Project',
        slug: 'ci-test-project',
        category: 'independent',
        summary: 'Temporary project created during automated test run.',
        technologies: ['Node.js', 'Supertest'],
        featured: false,
        order: 999,
      })
      .expect(201);

    const id = createRes.body._id;
    assert.equal(createRes.body.slug, 'ci-test-project');

    const updateRes = await request(app)
      .put(`/api/admin/projects/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'CI Test Project Updated', featured: true })
      .expect(200);

    assert.equal(updateRes.body.title, 'CI Test Project Updated');
    assert.equal(updateRes.body.featured, true);

    await request(app)
      .delete(`/api/admin/projects/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);
  });

  it('creates, updates, and deletes a SkillGroup via /api/admin/skills', async () => {
    const createRes = await request(app)
      .post('/api/admin/skills')
      .set('Authorization', `Bearer ${token}`)
      .send({
        category: 'CI Testing Stack',
        items: ['Node Test Runner', 'Supertest'],
        order: 999,
      })
      .expect(201);

    const id = createRes.body._id;

    const updateRes = await request(app)
      .put(`/api/admin/skills/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ items: ['Node Test Runner', 'Supertest', 'GitHub Actions'] })
      .expect(200);

    assert.equal(updateRes.body.items.length, 3);

    await request(app)
      .delete(`/api/admin/skills/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);
  });
});
