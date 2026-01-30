const express = require('express');
const session = require('express-session');
const path = require('path');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// When running behind a proxy (like Render), trust the first proxy so
// secure cookies and redirect detection work correctly.
if (isProduction) {
  app.set('trust proxy', 1);
}

// Initialize database
const db = new sqlite3.Database('portal.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Database connected');
  }
});

// Create tables
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL,
      full_name TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS assignments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER NOT NULL,
      student_name TEXT NOT NULL,
      filename TEXT NOT NULL,
      original_name TEXT NOT NULL,
      upload_date TEXT NOT NULL,
      FOREIGN KEY (student_id) REFERENCES users(id)
    )
  `);
});

// Create uploads directory
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'assignment-portal-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: isProduction, // Use secure cookies in production
    httpOnly: true
  }
}));

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static('public'));

// Authentication middleware
const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
};

const requireStudent = (req, res, next) => {
  if (!req.session.userId || req.session.role !== 'student') {
    return res.redirect('/login');
  }
  next();
};

const requireTeacher = (req, res, next) => {
  if (!req.session.userId || req.session.role !== 'teacher') {
    return res.redirect('/login');
  }
  next();
};

// Routes
app.get('/', (req, res) => {
  if (req.session.userId) {
    if (req.session.role === 'student') {
      return res.redirect('/student/dashboard');
    } else {
      return res.redirect('/teacher/dashboard');
    }
  }
  res.redirect('/login');
});

// Login page
app.get('/login', (req, res) => {
  res.render('login', { error: null });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.render('login', { error: 'Database error' });
    }
    
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.render('login', { error: 'Invalid username or password' });
    }
    
    req.session.userId = user.id;
    req.session.username = user.username;
    req.session.fullName = user.full_name;
    req.session.role = user.role;
    
    if (user.role === 'student') {
      res.redirect('/student/dashboard');
    } else {
      res.redirect('/teacher/dashboard');
    }
  });
});

// Register page
app.get('/register', (req, res) => {
  res.render('register', { error: null, success: null });
});

app.post('/register', (req, res) => {
  const { username, password, full_name, role } = req.body;
  
  if (!username || !password || !full_name || !role) {
    return res.render('register', { error: 'All fields are required', success: null });
  }
  
  if (role !== 'student' && role !== 'teacher') {
    return res.render('register', { error: 'Invalid role', success: null });
  }
  
  // Check if username exists
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, existingUser) => {
    if (err) {
      return res.render('register', { error: 'Database error', success: null });
    }
    
    if (existingUser) {
      return res.render('register', { error: 'Username already exists', success: null });
    }
    
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    db.run('INSERT INTO users (username, password, role, full_name) VALUES (?, ?, ?, ?)',
      [username, hashedPassword, role, full_name],
      (err) => {
        if (err) {
          return res.render('register', { error: 'Registration failed', success: null });
        }
        res.render('register', { error: null, success: 'Registration successful! Please login.' });
      }
    );
  });
});

// Student dashboard
app.get('/student/dashboard', requireStudent, (req, res) => {
  db.all('SELECT * FROM assignments WHERE student_id = ? ORDER BY upload_date DESC',
    [req.session.userId],
    (err, assignments) => {
      if (err) {
        return res.render('student-dashboard', {
          fullName: req.session.fullName,
          assignments: [],
          success: null,
          error: 'Error loading assignments'
        });
      }
      
      res.render('student-dashboard', { 
        fullName: req.session.fullName,
        assignments: assignments || [],
        success: req.query.success,
        error: req.query.error
      });
    }
  );
});

// Upload assignment
app.post('/student/upload', requireStudent, upload.single('assignment'), (req, res) => {
  if (!req.file) {
    return res.redirect('/student/dashboard?error=No file uploaded');
  }
  
  db.run('INSERT INTO assignments (student_id, student_name, filename, original_name, upload_date) VALUES (?, ?, ?, ?, ?)',
    [req.session.userId, req.session.fullName, req.file.filename, req.file.originalname, new Date().toISOString()],
    (err) => {
      if (err) {
        return res.redirect('/student/dashboard?error=Upload failed');
      }
      res.redirect('/student/dashboard?success=Assignment uploaded successfully');
    }
  );
});

// Teacher dashboard
app.get('/teacher/dashboard', requireTeacher, (req, res) => {
  // Get all assignments with student info
  db.all(`
    SELECT a.*, u.username 
    FROM assignments a 
    JOIN users u ON a.student_id = u.id 
    ORDER BY a.upload_date DESC
  `, [], (err, assignments) => {
    if (err) {
      return res.render('teacher-dashboard', {
        fullName: req.session.fullName,
        assignments: [],
        totalStudents: 0,
        studentsSubmitted: 0,
        studentsNotSubmitted: 0
      });
    }
    
    // Get statistics
    db.get('SELECT COUNT(*) as count FROM users WHERE role = "student"', [], (err, studentCount) => {
      const totalStudents = studentCount ? studentCount.count : 0;
      
      db.get('SELECT COUNT(DISTINCT student_id) as count FROM assignments', [], (err, submittedCount) => {
        const studentsSubmitted = submittedCount ? submittedCount.count : 0;
        
        res.render('teacher-dashboard', { 
          fullName: req.session.fullName,
          assignments: assignments || [],
          totalStudents: totalStudents,
          studentsSubmitted: studentsSubmitted,
          studentsNotSubmitted: totalStudents - studentsSubmitted
        });
      });
    });
  });
});

// Download assignment
app.get('/teacher/download/:id', requireTeacher, (req, res) => {
  db.get('SELECT * FROM assignments WHERE id = ?', [req.params.id], (err, assignment) => {
    if (err || !assignment) {
      return res.redirect('/teacher/dashboard');
    }
    
    const filePath = path.join(__dirname, 'uploads', assignment.filename);
    res.download(filePath, assignment.original_name);
  });
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('Press Ctrl+C to stop the server');
});
