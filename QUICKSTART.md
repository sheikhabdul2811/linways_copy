# Quick Start Guide

## ✅ Server is Running!

Your assignment portal is now live at: **http://localhost:3000**

## 🚀 How to Use

### First Time Setup:

1. **Open your browser** and go to: http://localhost:3000

2. **Register as a Student:**
   - Click "Register here"
   - Enter your full name (e.g., "John Doe")
   - Create a username (e.g., "student1")
   - Create a password
   - Select "Student" from the dropdown
   - Click Register

3. **Register as a Teacher:**
   - Click "Register here" 
   - Enter your full name (e.g., "Ms. Smith")
   - Create a username (e.g., "teacher1")
   - Create a password
   - Select "Teacher" from the dropdown
   - Click Register

### Student Features:
- ✅ Login with student credentials
- 📤 Upload assignments (Max 10MB)
- 📋 View submission history
- 🕐 Track upload dates

### Teacher Features:
- ✅ Login with teacher credentials
- 📊 View submission statistics
- 👥 See all students and their submissions
- ⬇️ Download assignments for marking
- 📈 Track who submitted and who didn't

## 📝 Test Users (After Registration)

You can register multiple test accounts:
- **Students**: student1, student2, student3, etc.
- **Teachers**: teacher1, teacher2, etc.

## 🔧 Server Commands

- **Start server**: `npm start`
- **Stop server**: Press `Ctrl+C` in the terminal
- **Restart server**: Stop and run `npm start` again

## 📁 Supported File Types

Students can upload:
- PDF files (.pdf)
- Word documents (.doc, .docx)
- Text files (.txt)
- ZIP archives (.zip)
- Images (.jpg, .jpeg, .png)

## 🎨 Features Included

✅ Secure authentication with password hashing
✅ Separate student and teacher dashboards
✅ File upload with validation
✅ Download functionality for teachers
✅ Submission tracking and statistics
✅ Responsive design
✅ Session management (24-hour sessions)

## 📊 Teacher Dashboard Stats

The teacher dashboard shows:
- **Total Students**: All registered students
- **Submitted**: Students who uploaded assignments
- **Not Submitted**: Students who haven't uploaded yet

## 💡 Tips

- Make sure to register at least one student and one teacher to test all features
- Students can upload multiple assignments
- Teachers can see all submissions from all students
- Files are stored securely in the `uploads/` folder
- Database is stored in `portal.db` file

Enjoy your assignment portal! 🎓
