require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

const database = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'new_light_school',
  waitForConnections: true,
  connectionLimit: 10
});

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function requireText(value, fieldName) {
  if (!value || String(value).trim() === '') {
    const error = new Error(`${fieldName} is required.`);
    error.statusCode = 400;
    throw error;
  }

  return String(value).trim();
}

app.get('/api/health', async (request, response, next) => {
  try {
    await database.query('SELECT 1');
    response.json({ ok: true, database: 'connected' });
  } catch (error) {
    next(error);
  }
});

app.post('/api/admission-enquiries', async (request, response, next) => {
  try {
    const parentName = requireText(request.body.parentName, 'Parent name');
    const phone = requireText(request.body.phone, 'Phone');
    const studentName = requireText(request.body.studentName, 'Student name');
    const className = requireText(request.body.className, 'Class');
    const dateOfBirth = request.body.dateOfBirth || null;
    const email = request.body.email || null;

    const [result] = await database.execute(
      `INSERT INTO admission_enquiries
        (parent_name, phone, student_name, class_name, date_of_birth, email)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [parentName, phone, studentName, className, dateOfBirth, email]
    );

    response.status(201).json({
      ok: true,
      message: 'Admission enquiry saved.',
      id: result.insertId
    });
  } catch (error) {
    next(error);
  }
});

app.get('/api/admission-enquiries', async (request, response, next) => {
  try {
    const [rows] = await database.execute(
      `SELECT id, parent_name, phone, student_name, class_name, date_of_birth, email, status, created_at
       FROM admission_enquiries
       ORDER BY created_at DESC`
    );

    response.json({ ok: true, admissionEnquiries: rows });
  } catch (error) {
    next(error);
  }
});

app.post('/api/contact-messages', async (request, response, next) => {
  try {
    const name = requireText(request.body.name, 'Name');
    const phone = requireText(request.body.phone, 'Phone');
    const subject = requireText(request.body.subject, 'Subject');
    const message = requireText(request.body.message, 'Message');
    const email = request.body.email || null;

    const [result] = await database.execute(
      `INSERT INTO contact_messages
        (name, phone, email, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [name, phone, email, subject, message]
    );

    response.status(201).json({
      ok: true,
      message: 'Contact message saved.',
      id: result.insertId
    });
  } catch (error) {
    next(error);
  }
});

app.get('/api/contact-messages', async (request, response, next) => {
  try {
    const [rows] = await database.execute(
      `SELECT id, name, phone, email, subject, message, status, created_at
       FROM contact_messages
       ORDER BY created_at DESC`
    );

    response.json({ ok: true, contactMessages: rows });
  } catch (error) {
    next(error);
  }
});

app.get('/api/portal-accounts', async (request, response, next) => {
  try {
    const [rows] = await database.execute(
      `SELECT id, full_name, email, phone, role, student_name, class_name, is_active, created_at
       FROM portal_accounts
       ORDER BY created_at DESC`
    );

    response.json({ ok: true, portalAccounts: rows });
  } catch (error) {
    next(error);
  }
});

app.post('/api/login', async (request, response, next) => {
  try {
    const email = requireText(request.body.email, 'Email');
    const password = requireText(request.body.password, 'Password');

    const [accounts] = await database.execute(
      `SELECT id, full_name, email, role, password_hash, student_name, class_name
       FROM portal_accounts
       WHERE email = ? AND is_active = TRUE
       LIMIT 1`,
      [email]
    );

    if (accounts.length === 0) {
      return response.status(401).json({ ok: false, message: 'Invalid email or password.' });
    }

    const account = accounts[0];
    const passwordMatches = await bcrypt.compare(password, account.password_hash);

    if (!passwordMatches) {
      return response.status(401).json({ ok: false, message: 'Invalid email or password.' });
    }

    response.json({
      ok: true,
      account: {
        id: account.id,
        fullName: account.full_name,
        email: account.email,
        role: account.role,
        studentName: account.student_name,
        className: account.class_name
      }
    });
  } catch (error) {
    next(error);
  }
});

app.get('/', (request, response) => {
  response.sendFile(path.join(__dirname, 'index.html'));
});

app.use((error, request, response, next) => {
  console.error(error);

  response.status(error.statusCode || 500).json({
    ok: false,
    message: error.message || 'Something went wrong.'
  });
});

app.listen(port, () => {
  console.log(`New Light backend is running at http://localhost:${port}`);
});
