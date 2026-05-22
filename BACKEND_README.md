# New Light School MySQL Backend

This is a simple Node.js + Express + MySQL backend for the website.

## Files

- `server.js` has all backend routes in one readable file.
- `database.sql` creates the database tables.
- `.env.example` shows the settings you need for MySQL.
- `package.json` lists the required Node packages.

## Setup

1. Install Node dependencies:

   ```bash
   npm install
   ```

2. Create the MySQL database:

   ```bash
   mysql -u root -p < database.sql
   ```

3. Copy `.env.example` to `.env` and update your MySQL password:

   ```bash
   copy .env.example .env
   ```

4. Start the backend:

   ```bash
   npm start
   ```

5. Open the website from the backend:

   ```text
   http://localhost:3000
   ```

## API Routes

- `GET /api/health`
- `POST /api/admission-enquiries`
- `GET /api/admission-enquiries`
- `POST /api/contact-messages`
- `GET /api/contact-messages`
- `GET /api/portal-accounts`
- `POST /api/login`

Demo login accounts are included in `database.sql`.

- Parent: `parent@example.com`
- Student: `student@example.com`
- Password: `ChangeMe123!`
