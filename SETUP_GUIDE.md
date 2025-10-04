# Quick Setup Guide

This guide will help you get the One Coding Academy Job Board running on your local machine in under 10 minutes.

## Step 1: Prerequisites Check

Ensure you have these installed:
- Python 3.8+ (`python --version`)
- Node.js 16+ (`node --version`)
- MySQL 8.0+ (`mysql --version`)

## Step 2: Database Setup

1. Open MySQL:
```bash
mysql -u root -p
```

2. Create database:
```sql
CREATE DATABASE job_board_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;
```

## Step 3: Backend Setup (5 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Edit .env with your MySQL password

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create admin user
python manage.py createsuperuser
# Follow prompts to create admin account

# Start backend server
python manage.py runserver
```

✅ Backend should be running at `http://localhost:8000`

## Step 4: Frontend Setup (3 minutes)

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start frontend server
npm start
```

✅ Frontend should open automatically at `http://localhost:3000`

## Step 5: Test the Application

### Test Admin Dashboard
1. Go to `http://localhost:3000/login`
2. Login with your superuser credentials
3. Access admin dashboard at `http://localhost:3000/admin-dashboard`

### Test Student Flow
1. Click "Register" and create a student account
2. Browse jobs at `http://localhost:3000/jobs`
3. Apply to a job
4. Check your dashboard at `http://localhost:3000/student-dashboard`

### Test Company Flow
1. Register a company account
2. Post a new job
3. Wait for admin approval
4. View applications at `http://localhost:3000/company-dashboard`

## Common Issues & Solutions

### Issue: MySQL Connection Error
**Solution**: Check that MySQL is running and credentials in `.env` are correct

```bash
# Check MySQL status
# On Windows:
mysql -u root -p

# On macOS/Linux:
sudo service mysql status
```

### Issue: Port Already in Use
**Solution**: Change the port or kill the process

```bash
# Backend (change port)
python manage.py runserver 8001

# Frontend (change port)
PORT=3001 npm start
```

### Issue: Missing Dependencies
**Solution**: Reinstall dependencies

```bash
# Backend
pip install -r requirements.txt --force-reinstall

# Frontend
rm -rf node_modules
npm install
```

### Issue: CORS Errors
**Solution**: Ensure frontend URL is in `CORS_ALLOWED_ORIGINS` in `backend/job_board/settings.py`

## Environment Variables

### Backend (.env)
```env
DB_NAME=job_board_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=3306

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_app_password
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000/api
```

## Next Steps

1. **Customize Branding**: Update colors, logos, and text
2. **Add Sample Data**: Create test jobs and applications
3. **Configure Email**: Set up SMTP for notifications
4. **Explore Features**: Test all user roles and workflows

## Getting Help

- Check the main README.md for detailed documentation
- Review API endpoints in the backend code
- Test API using Django REST Framework browsable API at `http://localhost:8000/api/`

## Production Deployment Checklist

Before deploying to production:

- [ ] Set `DEBUG = False` in Django settings
- [ ] Generate new `SECRET_KEY`
- [ ] Configure production database
- [ ] Set up proper email service
- [ ] Configure domain and HTTPS
- [ ] Set up static file serving
- [ ] Configure CORS for production domain
- [ ] Set up automated backups
- [ ] Configure monitoring and logging
- [ ] Run security checks
- [ ] Test all features thoroughly

---

Happy Coding! 🚀
