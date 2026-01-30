# 🚀 Deploying to Render

## Step-by-Step Deployment Guide

### Prerequisites
- GitHub account
- Render account (sign up at https://render.com)

---

## 📋 Deployment Steps

### 1. **Push Your Code to GitHub**

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Ready for Render deployment"

# Create a new repository on GitHub, then:
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

### 2. **Deploy on Render**

1. **Go to [Render Dashboard](https://dashboard.render.com/)**

2. **Click "New +" → Select "Web Service"**

3. **Connect Your GitHub Repository:**
   - Click "Connect GitHub"
   - Select your repository
   - Click "Connect"

4. **Configure Your Service:**
   
   **Basic Settings:**
   - **Name:** `assignment-portal` (or your preferred name)
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Runtime:** `Node`
   
   **Build & Deploy:**
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   
   **Instance Type:**
   - Select **Free** plan

5. **Add Persistent Disk (IMPORTANT!):**
   - Scroll to "Disk" section
   - Click "Add Disk"
   - **Name:** `assignment-data`
   - **Mount Path:** `/opt/render/project/src`
   - **Size:** 1 GB (free tier)
   - Click "Save"

6. **Environment Variables (Auto-configured):**
   - `NODE_ENV` → `production`
   - `SESSION_SECRET` → Auto-generated

7. **Click "Create Web Service"**

### 3. **Wait for Deployment**
   - Render will build and deploy your app
   - Watch the logs for any errors
   - Usually takes 2-5 minutes

### 4. **Access Your App**
   - Once deployed, you'll get a URL like:
   - `https://assignment-portal-xxxx.onrender.com`
   - Click it to open your live site!

---

## ⚙️ Post-Deployment

### **Test Your Application:**
1. Register a student account
2. Register a teacher account
3. Upload an assignment as student
4. Download assignment as teacher

### **Monitor Your App:**
- Check logs in Render dashboard
- Monitor usage and performance
- Free tier: App sleeps after 15 min of inactivity

---

## 🔧 Important Notes

### **Free Tier Limitations:**
- ✅ 750 hours/month (enough for most uses)
- ⚠️ Sleeps after 15 min inactivity (50 second cold start)
- ✅ 1 GB persistent storage included
- ✅ Custom domain support

### **Database & Files:**
- SQLite database stored on persistent disk
- Uploaded assignments stored on persistent disk
- **Backup regularly!** (Download from Render dashboard)

### **Performance Tips:**
- App goes to sleep when inactive (free tier)
- First request after sleep takes ~50 seconds
- Consider upgrading to paid tier ($7/month) for always-on

---

## 🔄 Updating Your App

When you make changes:

```bash
git add .
git commit -m "Update description"
git push
```

Render will automatically redeploy! 🎉

---

## 🐛 Troubleshooting

### **Build Failed:**
- Check Render logs for error details
- Ensure `package.json` is committed
- Verify Node.js version compatibility

### **App Crashes:**
- Check "Logs" in Render dashboard
- Ensure environment variables are set
- Verify persistent disk is mounted

### **Files Not Persisting:**
- Ensure disk is added and mounted correctly
- Check mount path: `/opt/render/project/src`
- Verify disk size hasn't exceeded limit

### **Database Issues:**
- Database file must be on persistent disk
- Check file permissions
- View logs for SQLite errors

---

## 📞 Need Help?

- **Render Docs:** https://render.com/docs
- **Render Community:** https://community.render.com
- **GitHub Issues:** Create issue in your repo

---

## 🎉 You're Live!

Your assignment portal is now accessible worldwide! Share the URL with students and teachers.

**Example URL:** `https://assignment-portal-xxxx.onrender.com`

Enjoy! 🚀
