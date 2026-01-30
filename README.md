# Assignment Submission Portal

A web-based assignment submission system where students can upload assignments and teachers can download and track submissions.

## Features

### For Students:
- Register and login with student credentials
- Upload assignments (PDF, DOC, DOCX, TXT, ZIP, images)
- View submission history
- Track uploaded assignments

### For Teachers:
- Register and login with teacher credentials
- View all student submissions
- Download assignments for marking
- See submission statistics (total students, submitted, not submitted)

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite (better-sqlite3)
- **Authentication**: bcryptjs with express-session
- **File Upload**: Multer
- **Template Engine**: EJS
- **Frontend**: HTML, CSS, JavaScript

## Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

   For development with auto-restart:
   ```bash
   npm run dev
   ```

3. **Access the application**:
   Open your browser and navigate to: `http://localhost:3000`

## Usage

### First Time Setup:

1. **Register as a Student**:
   - Click "Register here" on the login page
   - Fill in your details
   - Select "Student" as role
   - Click Register

2. **Register as a Teacher**:
   - Click "Register here" on the login page
   - Fill in your details
   - Select "Teacher" as role
   - Click Register

### Student Workflow:

1. Login with student credentials
2. Click "Choose File" to select your assignment
3. Click "Upload Assignment"
4. View your submission history below

### Teacher Workflow:

1. Login with teacher credentials
2. View the dashboard showing:
   - Total number of students
   - Number of students who submitted
   - Number of students who haven't submitted
3. Browse all submissions in the table
4. Click "Download" to download any assignment for marking

## File Structure

```
assignment-portal/
├── server.js              # Main server file
├── package.json           # Dependencies
├── portal.db             # SQLite database (auto-created)
├── public/
│   └── style.css         # Styling
├── views/
│   ├── login.ejs         # Login page
│   ├── register.ejs      # Registration page
│   ├── student-dashboard.ejs  # Student dashboard
│   └── teacher-dashboard.ejs  # Teacher dashboard
└── uploads/              # Assignment storage (auto-created)
```

## Security Features

- Password hashing using bcryptjs
- Session-based authentication
- Role-based access control (student/teacher)
- File size limits (10MB max)
- Secure file uploads with unique filenames

## Database Schema

### Users Table:
- id (Primary Key)
- username (Unique)
- password (Hashed)
- role (student/teacher)
- full_name

### Assignments Table:
- id (Primary Key)
- student_id (Foreign Key)
- student_name
- filename (stored filename)
- original_name (original filename)
- upload_date

## Notes

- Default port: 3000
- Maximum file size: 10MB
- Supported file formats: PDF, DOC, DOCX, TXT, ZIP, JPG, JPEG, PNG
- Sessions expire after 24 hours

## License

ISC
