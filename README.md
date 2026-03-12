# Email Sender System

A simple full-stack email sending system consisting of:

- **Backend**: Node.js + Express REST API using Nodemailer (SMTP)
- **Frontend**: React single-page app (React + Webpack)

It allows a user to:

- Enter recipients (To, optional CC and BCC)
- Enter subject and message body
- Attach files
- Submit the form
- See a clear success or error message

The backend performs server-side validation, handles file uploads, and sends the email using a configured SMTP provider.

## Project Structure

```text
email-sender-system
│
├── backend
│   ├── src
│   │   ├── controllers
│   │   │   └── emailController.js
│   │   ├── routes
│   │   │   └── emailRoutes.js
│   │   ├── services
│   │   │   └── emailService.js
│   │   ├── middleware
│   │   │   ├── validationMiddleware.js
│   │   │   └── errorHandler.js
│   │   ├── validators
│   │   │   └── emailValidator.js
│   │   ├── config
│   │   │   └── mailConfig.js
│   │   └── app.js
│   ├── uploads
│   ├── .env (not committed)
│   ├── package.json
│   └── server.js
│
└── frontend
    ├── public
    │   └── index.html
    ├── src
    │   ├── App.js
    │   └── index.js
    ├── .babelrc
    ├── webpack.config.js
    └── package.json
```

## Backend

### Tech Stack

- Node.js
- Express
- Nodemailer (SMTP)
- Multer (file uploads)
- express-validator (validation)
- dotenv (environment configuration)

### Running the Backend

```bash
cd backend
npm install
npm run dev   # or: npm start
```

By default, the backend listens on `http://localhost:5000`.

### API Endpoint

- **POST** `/api/email/send`

**Content type**: `multipart/form-data`

**Fields**:

- `to` (string, required): Comma-separated list of recipient email addresses.
- `cc` (string, optional): Single CC address.
- `bcc` (string, optional): Single BCC address.
- `subject` (string, required): Email subject.
- `body` (string, required): Email body. Used for both plain text and HTML body.
- `attachments` (file, optional, multiple): Uploaded files.

The backend requires **at least one** `to` recipient to be provided. Email lists are validated server-side.

**Success response** (`200 OK`):

```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

**Validation error** (`400 Bad Request`):

```json
{
  "success": false,
  "message": "Validation failed",
  "details": ["Subject is required", "Email body cannot be empty"]
}
```

**Email sending error** (e.g. SMTP problem, `502 Bad Gateway`):

```json
{
  "success": false,
  "message": "Failed to send email"
}
```
### Configuration & Security

Environment variables (backend `.env` file):

```env
PORT=3000

SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
SMTP_FROM="Your Name <no-reply@example.com>"
```

- **Do not commit** real credentials. The `.env` file is ignored by Git via `.gitignore`.
- SMTP host, credentials, and sender address are loaded from the environment:
  - The `from` address for emails is taken from `SMTP_FROM`.

## Frontend

### Tech Stack

- React 18
- Webpack + Babel

### Running the Frontend

```bash
cd frontend
npm install
npm start
```

The app runs on `http://localhost:8080` and talks to the backend at `http://localhost:3000`.

## Running the Full System

1. Create and populate `backend/.env` with the required environment variables (no real secrets in Git).
2. Start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. In a separate terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Open `http://localhost:8080` in your browser.
5. Fill in the form, attach files if desired, and click **Send Email**.

If everything is configured correctly, the email will be delivered and you will see a success message in the UI.

